import { useMemo, useState } from 'react';
import { Search, Send, Paperclip } from 'lucide-react';
import DemoNotice from '../../components/feedback/DemoNotice';
import Button from '../../components/common/Button';
import { demoCandidateConversations } from '../../data/mock/candidateData';
import { useApp } from '../../context/AppContext';

export function MessagesPage({ mode = 'candidate' }) {
  const { notify } = useApp();
  const [search, setSearch] = useState('');
  const [conversations, setConversations] = useState(demoCandidateConversations);
  const [selectedId, setSelectedId] = useState(demoCandidateConversations[0].id);
  const [draft, setDraft] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter(
      (c) =>
        c.participant.toLowerCase().includes(q) ||
        c.jobTitle.toLowerCase().includes(q)
    );
  }, [conversations, search]);

  const active = conversations.find((c) => c.id === selectedId) || conversations[0];

  const handleSend = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === active.id
          ? {
              ...c,
              messages: [
                ...c.messages,
                {
                  id: `local-${Date.now()}`,
                  sender: mode === 'hr' ? 'hr' : 'candidate',
                  text: draft.trim(),
                  time: 'Just now (local preview)',
                },
              ],
            }
          : c
      )
    );
    setDraft('');
    notify('Message displayed locally only. Real-time Flask-SocketIO messaging is deferred to a later phase.', 'info');
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-ink tracking-tight">
          {mode === 'hr' ? 'Candidate messages' : 'Messages'}
        </h1>
        <p className="text-sm text-ink-secondary mt-1">
          Preview interface for future recruiter–candidate conversations.
        </p>
      </div>

      <DemoNotice message="Demonstration conversations only — No live Socket.IO or backend messages are transmitted during Phase 1." />

      <div className="bg-canvas gn-hairline rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[520px]">
        {/* Conversation List */}
        <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-border-hairline flex flex-col">
          <div className="p-3.5 border-b border-border-hairline">
            <div className="relative">
              <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search conversations..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-surface border border-border-hairline rounded-lg focus:border-brand-forest focus:outline-none"
              />
            </div>
          </div>

          <div className="divide-y divide-border-hairline overflow-y-auto flex-1">
            {filtered.map((conv) => {
              const selected = conv.id === active.id;
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => setSelectedId(conv.id)}
                  className={`w-full text-left p-4 transition-colors cursor-pointer ${
                    selected ? 'bg-surface-muted' : 'hover:bg-surface'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-ink truncate">{conv.participant}</p>
                    <span className="text-[11px] text-ink-muted tabular-nums shrink-0">{conv.lastTimestamp}</span>
                  </div>
                  <p className="text-xs text-brand-forest truncate mt-0.5">{conv.jobTitle}</p>
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <p className="text-xs text-ink-muted truncate">
                      {conv.messages[conv.messages.length - 1]?.text}
                    </p>
                    {conv.unread > 0 && (
                      <span className="text-[11px] font-mono font-bold text-brand-forest shrink-0">
                        {conv.unread} new
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Thread */}
        <div className="md:col-span-8 flex flex-col">
          <div className="px-6 py-4 border-b border-border-hairline">
            <p className="text-sm font-semibold text-ink">{active.participant}</p>
            <p className="text-xs text-ink-muted">{active.role} · {active.jobTitle}</p>
          </div>

          <div className="flex-1 p-6 space-y-4 overflow-y-auto bg-surface/50">
            {active.messages.map((msg) => {
              const isOwn = (mode === 'hr' && msg.sender === 'hr') || (mode === 'candidate' && msg.sender === 'candidate');
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-md px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      isOwn
                        ? 'bg-brand-forest text-white rounded-br-sm'
                        : 'bg-canvas gn-hairline text-ink rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[11px] text-ink-muted mt-1 font-mono tabular-nums">
                    {msg.time}
                  </span>
                </div>
              );
            })}
          </div>

          <form onSubmit={handleSend} className="p-4 border-t border-border-hairline flex items-center gap-2.5 bg-canvas">
            <button
              type="button"
              onClick={() => notify('File attachments are deferred to Phase 2 S3 integration.', 'info')}
              aria-label="Attach file (preview)"
              className="p-2.5 rounded-lg text-ink-muted hover:text-ink hover:bg-surface cursor-pointer"
            >
              <Paperclip className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a demonstration message..."
              className="flex-1 px-3.5 py-2.5 text-sm bg-surface border border-border-hairline rounded-lg focus:border-brand-forest focus:outline-none"
            />
            <Button type="submit" size="sm">
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default MessagesPage;

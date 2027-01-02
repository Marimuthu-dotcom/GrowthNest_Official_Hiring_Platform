import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCheck,
  Paperclip,
  Search,
  Send,
  Sparkles,
} from 'lucide-react';
import DemoNotice from '../../components/feedback/DemoNotice';
import { demoCandidateConversations } from '../../data/mock/candidateData';
import { useApp } from '../../context/AppContext';

function getInitials(name = '') {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function MessagesPage({ mode = 'candidate' }) {
  const { notify } = useApp();
  const [search, setSearch] = useState('');
  const [conversations, setConversations] = useState(demoCandidateConversations);
  const [selectedId, setSelectedId] = useState(demoCandidateConversations[0].id);
  const [draft, setDraft] = useState('');
  const [mobileShowChat, setMobileShowChat] = useState(false);

  const messagesEndRef = useRef(null);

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

  // Auto-scroll to latest message when switching chats or sending
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [active.id, active.messages.length]);

  const handleSelectConversation = (id) => {
    setSelectedId(id);
    setMobileShowChat(true);
    // Clear unread badge locally when opened
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c))
    );
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;

    const nowTime = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    setConversations((prev) =>
      prev.map((c) =>
        c.id === active.id
          ? {
              ...c,
              lastTimestamp: nowTime,
              messages: [
                ...c.messages,
                {
                  id: `local-${Date.now()}`,
                  sender: mode === 'hr' ? 'hr' : 'candidate',
                  text: draft.trim(),
                  time: nowTime,
                },
              ],
            }
          : c
      )
    );
    setDraft('');
    notify(
      'Message displayed locally only. Real-time Flask-SocketIO messaging is deferred to a later phase.',
      'info'
    );
  };

  return (
    <div className="space-y-4 pb-2">
      {/* Compact Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-ink tracking-tight">
            {mode === 'hr' ? 'Candidate messages' : 'Messages'}
          </h1>
          <p className="text-sm text-ink-secondary mt-0.5">
            Direct recruiter conversations linked to each applied role.
          </p>
        </div>
      </div>

      <DemoNotice message="Demonstration conversations only — No live Socket.IO or backend messages are transmitted during Phase 1." />

      {/* WhatsApp-Style 2-Column Fixed-Height Chat Shell */}
      <div className="bg-canvas rounded-2xl border border-border-hairline/80 shadow-[0_4px_20px_rgba(12,53,32,0.05)] overflow-hidden grid grid-cols-1 md:grid-cols-12 h-[calc(100vh-14.5rem)] min-h-[520px] max-h-[720px]">
        {/* LEFT COLUMN: HR Contact List */}
        <aside
          className={`${
            mobileShowChat ? 'hidden md:flex' : 'flex'
          } md:col-span-4 lg:col-span-4 border-r border-border-hairline/80 flex-col h-full min-h-0 bg-canvas`}
        >
          {/* Search Bar Header */}
          <div className="p-3.5 border-b border-border-hairline/80 bg-surface/40 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search HR or applied role..."
                className="w-full pl-9 pr-3.5 py-2 text-sm bg-canvas border border-border-hairline/80 rounded-full focus:border-brand-forest focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Scrollable Conversations */}
          <div className="flex-1 overflow-y-auto divide-y divide-border-hairline/50">
            {filtered.map((conv) => {
              const selected = conv.id === active.id;
              const lastMsg = conv.messages[conv.messages.length - 1]?.text;

              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => handleSelectConversation(conv.id)}
                  className={`w-full text-left px-4 py-3.5 flex items-start gap-3 transition-colors cursor-pointer relative ${
                    selected
                      ? 'bg-emerald-50/70'
                      : 'hover:bg-surface/80'
                  }`}
                >
                  {/* Active Left Bar */}
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-brand-forest"
                    />
                  )}

                  {/* Avatar with Online Dot */}
                  <div className="relative shrink-0 mt-0.5">
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center text-xs font-bold ${
                        selected
                          ? 'bg-brand-forest text-white'
                          : 'bg-brand-forest/10 text-brand-forest'
                      }`}
                    >
                      {getInitials(conv.participant)}
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-brand-kelly border-2 border-canvas"
                    />
                  </div>

                  {/* Contact Info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-ink truncate">
                        {conv.participant}
                      </p>
                      <span
                        className={`text-[11px] tabular-nums shrink-0 ${
                          conv.unread > 0
                            ? 'text-brand-forest font-semibold'
                            : 'text-ink-muted'
                        }`}
                      >
                        {conv.lastTimestamp}
                      </span>
                    </div>

                    <p className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-forest truncate max-w-full mt-0.5">
                      <Sparkles className="w-2.5 h-2.5 shrink-0" />
                      <span className="truncate">{conv.jobTitle}</span>
                    </p>

                    <div className="flex items-center justify-between gap-2 mt-1">
                      <p className="text-xs text-ink-muted truncate">{lastMsg}</p>
                      {conv.unread > 0 && (
                        <span className="min-w-5 h-5 px-1.5 rounded-full bg-brand-forest text-white text-[10px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}

            {filtered.length === 0 && (
              <div className="p-6 text-center text-xs text-ink-muted">
                No conversations match &ldquo;{search}&rdquo;
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT COLUMN: Active Chat Thread */}
        <section
          className={`${
            mobileShowChat ? 'flex' : 'hidden md:flex'
          } md:col-span-8 lg:col-span-8 flex-col h-full min-h-0`}
        >
          {/* Fixed Chat Top Header */}
          <div className="px-5 py-3.5 border-b border-border-hairline/80 bg-canvas flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileShowChat(false)}
                aria-label="Back to conversations"
                className="md:hidden p-1.5 -ml-1.5 rounded-lg text-ink-secondary hover:bg-surface cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className="relative shrink-0">
                <div className="w-10 h-10 rounded-full bg-brand-forest text-white flex items-center justify-center text-xs font-bold">
                  {getInitials(active.participant)}
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-brand-kelly border-2 border-canvas" />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-bold text-ink truncate">
                  {active.participant}
                </p>
                <p className="text-xs text-ink-muted truncate">
                  {active.role} · <span className="text-brand-forest font-medium">{active.jobTitle}</span>
                </p>
              </div>
            </div>

            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-50 text-brand-forest border border-emerald-200/70 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-kelly" />
              HR Contact
            </span>
          </div>

          {/* Scrollable Messages Area with Subtle Pattern */}
          <div
            className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-3 bg-surface/60"
            style={{
              backgroundImage:
                'radial-gradient(rgba(12, 53, 32, 0.06) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          >
            {/* Date Pill */}
            <div className="flex justify-center pb-2">
              <span className="px-3 py-1 rounded-full bg-canvas/90 border border-border-hairline/70 text-[11px] font-medium text-ink-muted shadow-2xs">
                Applied Role · {active.jobTitle}
              </span>
            </div>

            {active.messages.map((msg) => {
              const isOwn =
                (mode === 'hr' && msg.sender === 'hr') ||
                (mode === 'candidate' && msg.sender === 'candidate');

              return (
                <div
                  key={msg.id}
                  className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[82%] sm:max-w-md px-3.5 py-2 rounded-2xl text-sm leading-relaxed shadow-[0_1px_2px_rgba(0,0,0,0.05)] ${
                      isOwn
                        ? 'bg-brand-forest text-white rounded-br-sm'
                        : 'bg-canvas text-ink border border-border-hairline/70 rounded-bl-sm'
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                    <div
                      className={`flex items-center justify-end gap-1 mt-1 text-[10px] font-mono tabular-nums ${
                        isOwn ? 'text-white/75' : 'text-ink-muted'
                      }`}
                    >
                      <span>{msg.time}</span>
                      {isOwn && <CheckCheck className="w-3.5 h-3.5 text-emerald-300" />}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Fixed Bottom Composer / Text Bar + Send Button */}
          <form
            onSubmit={handleSend}
            className="px-3.5 sm:px-5 py-3 border-t border-border-hairline/80 bg-canvas flex items-center gap-2.5 shrink-0"
          >
            <button
              type="button"
              onClick={() =>
                notify('File attachments are deferred to Phase 2 S3 integration.', 'info')
              }
              aria-label="Attach file (preview)"
              className="p-2.5 rounded-full text-ink-muted hover:text-brand-forest hover:bg-surface transition-colors cursor-pointer shrink-0"
            >
              <Paperclip className="w-5 h-5" />
            </button>

            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={`Message ${active.participant.split(' ')[0]}...`}
              className="flex-1 px-4 py-2.5 text-sm bg-surface border border-border-hairline/80 rounded-full focus:border-brand-forest focus:bg-canvas focus:outline-none transition-colors"
            />

            <button
              type="submit"
              disabled={!draft.trim()}
              aria-label="Send message"
              className="w-10 h-10 rounded-full bg-brand-forest text-white flex items-center justify-center shrink-0 hover:bg-brand-forest/90 active:scale-95 disabled:opacity-45 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
            >
              <Send className="w-4 h-4 -ml-0.5" />
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default MessagesPage;
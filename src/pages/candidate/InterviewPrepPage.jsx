import { useState } from 'react';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import DemoNotice from '../../components/feedback/DemoNotice';
import Button from '../../components/common/Button';
import { demoInterviewPrepTopics } from '../../data/mock/candidateData';

export function InterviewPrepPage() {
  const [selectedId, setSelectedId] = useState(demoInterviewPrepTopics[0].id);
  const [notes, setNotes] = useState('');
  const [practiced, setPracticed] = useState([]);

  const topic = demoInterviewPrepTopics.find((t) => t.id === selectedId) || demoInterviewPrepTopics[0];

  const markQuestionPracticed = (question) => {
    setPracticed((prev) =>
      prev.includes(question) ? prev.filter((q) => q !== question) : [...prev, question]
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink tracking-tight">Interview preparation</h1>
        <p className="text-sm text-ink-secondary mt-1">
          Structured study topics and practice questions curated as static Phase 1 sample content.
        </p>
      </div>

      <DemoNotice message="Static Sample Content Only — No AI API is connected during Phase 1. Future phases may introduce interactive practice guidance." />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Topic Selector */}
        <div className="lg:col-span-4 space-y-3">
          {demoInterviewPrepTopics.map((item) => {
            const active = item.id === topic.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`w-full text-left p-5 rounded-2xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-brand-forest text-white border-brand-forest'
                    : 'bg-canvas gn-hairline hover:bg-surface'
                }`}
              >
                <p className={`text-xs mb-1 ${active ? 'text-brand-saffron' : 'text-brand-forest font-medium'}`}>
                  {item.role}
                </p>
                <h2 className="text-sm font-semibold mb-3">{item.title}</h2>
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${active ? 'bg-white/20' : 'bg-surface-muted'}`}>
                  <div
                    className={`h-full rounded-full ${active ? 'bg-brand-saffron' : 'bg-brand-kelly'}`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
                <p className={`text-[11px] font-mono tabular-nums mt-1.5 ${active ? 'text-white/80' : 'text-ink-muted'}`}>
                  {item.progress}% reviewed (sample)
                </p>
              </button>
            );
          })}
        </div>

        {/* Study Sheet & Practice Scratchpad */}
        <div className="lg:col-span-8 bg-canvas gn-hairline rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-3">
            <BookOpen className="w-5 h-5 text-brand-forest shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-brand-forest">{topic.role}</p>
              <h2 className="text-xl font-bold text-ink">{topic.title}</h2>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface gn-hairline text-sm text-ink-secondary">
            <strong className="text-ink">Preparation tip:</strong> {topic.tips}
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-ink">Sample practice questions</h3>
            {topic.questions.map((q) => {
              const done = practiced.includes(q);
              return (
                <div
                  key={q}
                  className="p-4 rounded-xl border border-border-hairline flex items-start justify-between gap-4"
                >
                  <p className={`text-sm leading-relaxed ${done ? 'text-ink-muted line-through' : 'text-ink'}`}>
                    {q}
                  </p>
                  <button
                    type="button"
                    onClick={() => markQuestionPracticed(q)}
                    className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 cursor-pointer ${
                      done ? 'text-brand-forest' : 'text-ink-muted hover:text-brand-forest'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{done ? 'Done' : 'Mark'}</span>
                  </button>
                </div>
              );
            })}
          </div>

          <div className="space-y-2 pt-2 border-t border-border-hairline">
            <label htmlFor="prep-notes" className="block text-sm font-semibold text-ink">
              Personal practice notes (local session only)
            </label>
            <textarea
              id="prep-notes"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Draft talking points for your upcoming interview..."
              className="w-full p-3.5 text-sm bg-surface border border-border-hairline rounded-xl focus:border-brand-forest focus:outline-none"
            />
            <div className="flex justify-end">
              <Button variant="secondary" size="sm" onClick={() => setNotes('')}>
                Clear notes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InterviewPrepPage;

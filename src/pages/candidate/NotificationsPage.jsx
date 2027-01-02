import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell,
  Briefcase,
  Calendar,
  Check,
  CheckCheck,
  Circle,
  Sparkles,
} from 'lucide-react';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import { demoCandidateNotifications } from '../../data/mock/candidateData';

const CATEGORIES = [
  { id: 'All', label: 'All Activity', icon: Bell },
  { id: 'Interview', label: 'Interviews', icon: Calendar },
  { id: 'Application', label: 'Applications', icon: Briefcase },
  { id: 'Jobs', label: 'New Roles', icon: Sparkles },
];

function getTimeBucket(timestamp = '') {
  const lower = timestamp.toLowerCase();
  if (
    lower.includes('today') ||
    lower.includes('min') ||
    lower.includes('hour') ||
    lower.includes('just')
  ) {
    return 'Today';
  }
  if (lower.includes('yesterday')) return 'Yesterday';
  return 'Earlier';
}

export function NotificationsPage() {
  const [items, setItems] = useState(demoCandidateNotifications);
  const [category, setCategory] = useState('All');
  const [unreadOnly, setUnreadOnly] = useState(false);

  const navRefs = useRef([]);
  const [indicator, setIndicator] = useState({ top: 0, height: 0, opacity: 0 });

  const unreadCount = useMemo(() => items.filter((n) => !n.read).length, [items]);

  const counts = useMemo(() => {
    const map = { All: items.length };
    CATEGORIES.slice(1).forEach(({ id }) => {
      map[id] = items.filter((n) => n.category === id).length;
    });
    return map;
  }, [items]);

  // Smooth vertical sliding indicator on the left rail
  useEffect(() => {
    const idx = CATEGORIES.findIndex((c) => c.id === category);
    const el = navRefs.current[idx];
    if (el) {
      setIndicator({
        top: el.offsetTop,
        height: el.offsetHeight,
        opacity: 1,
      });
    }
  }, [category]);

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const toggleRead = (id) => {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  };

  const filtered = useMemo(() => {
    return items.filter((n) => {
      const matchCat = category === 'All' || n.category === category;
      const matchUnread = !unreadOnly || !n.read;
      return matchCat && matchUnread;
    });
  }, [items, category, unreadOnly]);

  const grouped = useMemo(() => {
    const groups = { Today: [], Yesterday: [], Earlier: [] };
    filtered.forEach((item) => {
      const bucket = getTimeBucket(item.timestamp);
      groups[bucket].push(item);
    });
    return Object.entries(groups).filter(([, list]) => list.length > 0);
  }, [filtered]);

  return (
    <div className="max-w-6xl pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* LEFT STICKY CONTROL RAIL */}
        <aside className="lg:col-span-4 lg:sticky lg:top-8 space-y-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-forest">
              Activity Log
            </p>
            <h1 className="text-3xl font-bold text-ink tracking-tight mt-1">
              Notifications
            </h1>
            <p className="text-sm text-ink-secondary mt-1.5 leading-relaxed">
              A quiet, chronological log of your interviews, application updates, and new roles.
            </p>
          </div>

          {/* Monochrome Green Unread Summary */}
          <div className="rounded-2xl bg-brand-forest text-white p-5 shadow-[0_8px_24px_rgba(12,53,32,0.14)] flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-white/75 font-medium">Unread alerts</p>
              <p className="text-3xl font-bold font-mono tabular-nums leading-none mt-1.5">
                {unreadCount}
              </p>
            </div>
            <Button
              size="sm"
              disabled={unreadCount === 0}
              onClick={markAllRead}
              className="!bg-white/15 hover:!bg-white/25 !text-white !border !border-white/20 !rounded-xl px-3.5 gap-1.5 disabled:opacity-40"
            >
              <CheckCheck className="w-4 h-4" />
              <span>Clear all</span>
            </Button>
          </div>

          {/* Vertical Category Rail with Sliding Active Pill */}
          <div className="bg-canvas rounded-2xl border border-border-hairline/80 p-2 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
            <div className="relative space-y-0.5">
              <span
                aria-hidden="true"
                style={{
                  transform: `translateY(${indicator.top}px)`,
                  height: `${indicator.height}px`,
                  opacity: indicator.opacity,
                }}
                className="absolute left-0 right-0 top-0 rounded-xl bg-brand-forest/8 border border-brand-forest/15 pointer-events-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />

              {CATEGORIES.map((cat, idx) => {
                const Icon = cat.icon;
                const isActive = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    ref={(el) => {
                      navRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`relative z-10 w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'text-brand-forest font-semibold'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4" />
                      <span>{cat.label}</span>
                    </span>
                    <span
                      className={`text-xs font-mono tabular-nums px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-brand-forest text-white'
                          : 'bg-surface text-ink-muted'
                      }`}
                    >
                      {counts[cat.id] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Unread Filter Toggle */}
            <div className="mt-2 pt-2 border-t border-border-hairline/70 px-2 pb-1">
              <button
                type="button"
                onClick={() => setUnreadOnly((prev) => !prev)}
                className="w-full flex items-center justify-between py-2 px-1.5 rounded-lg text-xs font-medium text-ink-secondary hover:text-ink cursor-pointer"
              >
                <span>Show unread only</span>
                <span
                  className={`w-9 h-5 rounded-full transition-colors p-0.5 flex items-center ${
                    unreadOnly ? 'bg-brand-forest justify-end' : 'bg-surface-muted justify-start'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
                </span>
              </button>
            </div>
          </div>
        </aside>

        {/* RIGHT EDITORIAL LEDGER STREAM (No connecting lines, Strict Green Palette) */}
        <section className="lg:col-span-8">
          {filtered.length === 0 ? (
            <div className="bg-canvas rounded-2xl border border-border-hairline/80 p-10 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
              <EmptyState
                title="All quiet here"
                description={
                  unreadOnly
                    ? 'No unread notifications in this category.'
                    : 'No notifications recorded under this filter yet.'
                }
                icon={Bell}
                actionLabel="View all activity"
                onAction={() => {
                  setCategory('All');
                  setUnreadOnly(false);
                }}
              />
            </div>
          ) : (
            <div className="space-y-8">
              {grouped.map(([bucket, list]) => (
                <div key={bucket}>
                  {/* Day Marker */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-brand-forest">
                      {bucket}
                    </span>
                    <span className="h-px flex-1 bg-border-hairline/80" />
                    <span className="text-[11px] font-mono tabular-nums text-ink-muted">
                      {list.length} {list.length === 1 ? 'event' : 'events'}
                    </span>
                  </div>

                  {/* Clean Monochrome Rows */}
                  <div className="divide-y divide-border-hairline/70 border-t border-b border-border-hairline/70 bg-canvas rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
                    {list.map((n) => {
                      const catObj = CATEGORIES.find((c) => c.id === n.category) || CATEGORIES[0];
                      const Icon = catObj.icon;

                      return (
                        <article
                          key={n.id}
                          className={`group grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 px-5 py-4.5 transition-colors ${
                            n.read ? 'bg-canvas hover:bg-surface/40' : 'bg-brand-forest/[0.03] hover:bg-brand-forest/[0.05]'
                          }`}
                        >
                          {/* Left Meta Column: Status Dot + Timestamp */}
                          <div className="sm:col-span-3 flex sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-1.5 pt-0.5">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                                n.read
                                  ? 'bg-surface text-ink-muted'
                                  : 'bg-brand-forest/10 text-brand-forest'
                              }`}
                            >
                              <Icon className="w-3 h-3" />
                              {n.category}
                            </span>
                            <span className="text-[11px] text-ink-muted font-mono tabular-nums">
                              {n.timestamp}
                            </span>
                          </div>

                          {/* Middle Content Column */}
                          <div className="sm:col-span-7 space-y-1 min-w-0">
                            <div className="flex items-center gap-2">
                              {!n.read && (
                                <span
                                  aria-label="Unread"
                                  className="w-2 h-2 rounded-full bg-brand-forest shrink-0"
                                />
                              )}
                              <h2
                                className={`text-[15px] leading-snug ${
                                  n.read ? 'font-medium text-ink/80' : 'font-bold text-ink'
                                }`}
                              >
                                {n.title}
                              </h2>
                            </div>
                            <p className="text-sm text-ink-secondary leading-relaxed">
                              {n.message}
                            </p>
                          </div>

                          {/* Right Action Column */}
                          <div className="sm:col-span-2 flex sm:justify-end items-start pt-0.5">
                            <button
                              type="button"
                              onClick={() => toggleRead(n.id)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-ink-muted hover:text-brand-forest hover:bg-brand-forest/8 border border-transparent hover:border-brand-forest/15 transition-all shrink-0 cursor-pointer whitespace-nowrap"
                            >
                              {n.read ? (
                                <>
                                  <Circle className="w-3 h-3" />
                                  <span>Unread</span>
                                </>
                              ) : (
                                <>
                                  <Check className="w-3.5 h-3.5 text-brand-forest" />
                                  <span className="text-brand-forest font-semibold">Read</span>
                                </>
                              )}
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default NotificationsPage;
import { useState } from 'react';
import { Bell } from 'lucide-react';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import { demoCandidateNotifications } from '../../data/mock/candidateData';

export function NotificationsPage() {
  const [items, setItems] = useState(demoCandidateNotifications);
  const [category, setCategory] = useState('All');

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const toggleRead = (id) => {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  };

  const filtered = category === 'All' ? items : items.filter((n) => n.category === category);

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink tracking-tight">Notifications</h1>
          <p className="text-sm text-ink-secondary mt-1">
            Application updates, interview alerts, and newly published role notices (demo data).
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={markAllRead}>
          Mark all as read
        </Button>
      </div>

      <div className="flex flex-wrap gap-1.5 p-1 bg-canvas gn-hairline rounded-xl w-fit">
        {['All', 'Application', 'Interview', 'Jobs'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer transition-colors ${
              category === cat ? 'bg-brand-forest text-white' : 'text-ink-secondary hover:bg-surface'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No notifications in this category"
          description="You are all caught up."
          icon={Bell}
        />
      ) : (
        <div className="bg-canvas gn-hairline rounded-2xl divide-y divide-border-hairline">
          {filtered.map((n) => (
            <div
              key={n.id}
              className={`p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3 ${
                n.read ? 'bg-canvas' : 'bg-surface'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <span className="font-semibold text-brand-forest">{n.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{n.timestamp}</span>
                  {!n.read && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-brand-ochre-dark">Unread</span>
                    </>
                  )}
                </div>
                <h2 className="text-sm font-semibold text-ink">{n.title}</h2>
                <p className="text-sm text-ink-secondary">{n.message}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleRead(n.id)}
                className="text-xs font-medium text-brand-forest hover:underline shrink-0 cursor-pointer"
              >
                {n.read ? 'Mark unread' : 'Mark read'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NotificationsPage;

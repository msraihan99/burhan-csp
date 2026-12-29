import { useCallback, useEffect, useState } from 'react';
import {
  Bell,
  ClipboardList,
  Loader2,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { api } from '../lib/api';
import type { CspStats, Notice, RequestStatus, ServiceRequestItem } from '../types';

interface AdminPageProps {
  onDataChanged: () => void;
}

const STATUSES: RequestStatus[] = ['PENDING', 'IN_REVIEW', 'READY', 'COMPLETED', 'CANCELLED'];

export default function AdminPage({ onDataChanged }: AdminPageProps) {
  const [token, setToken] = useState(() => sessionStorage.getItem('bob_csp_token') || '');
  const [username, setUsername] = useState('burhan');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  const [tab, setTab] = useState<'requests' | 'notices'>('requests');
  const [stats, setStats] = useState<CspStats | null>(null);
  const [requests, setRequests] = useState<ServiceRequestItem[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [filter, setFilter] = useState('ALL');
  const [savingId, setSavingId] = useState<number | null>(null);

  const [nTitle, setNTitle] = useState('');
  const [nContent, setNContent] = useState('');
  const [nBadge, setNBadge] = useState('IMPORTANT');

  const loadAll = useCallback(async (activeToken: string, statusFilter: string) => {
    setLoading(true);
    try {
      const [s, r, n] = await Promise.all([
        api.adminStats(activeToken),
        api.adminRequests(activeToken, statusFilter),
        api.adminNotices(activeToken),
      ]);
      setStats(s);
      setRequests(r);
      setNotices(n);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Session expired.');
      sessionStorage.removeItem('bob_csp_token');
      setToken('');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      loadAll(token, filter);
    }
  }, [token, filter, loadAll]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoading(true);
    try {
      const res = await api.adminLogin(username, password);
      sessionStorage.setItem('bob_csp_token', res.token);
      setToken(res.token);
      setPassword('');
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : 'Could not reach backend. Start Spring Boot to sign in.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    if (token) await api.adminLogout(token).catch(() => {});
    sessionStorage.removeItem('bob_csp_token');
    setToken('');
  };

  const handleSave = async (req: ServiceRequestItem, status: RequestStatus, remarks: string) => {
    setSavingId(req.id);
    try {
      await api.adminUpdateStatus(token, req.id, status, remarks);
      await loadAll(token, filter);
      onDataChanged();
    } finally {
      setSavingId(null);
    }
  };

  const handleCreateNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nTitle.trim() || !nContent.trim()) return;
    await api.adminCreateNotice(token, nTitle, nContent, nBadge);
    setNTitle('');
    setNContent('');
    await loadAll(token, filter);
    onDataChanged();
  };

  const handleDeleteNotice = async (id: number) => {
    await api.adminDeleteNotice(token, id);
    await loadAll(token, filter);
    onDataChanged();
  };

  return (
    <div>
      <section className="mesh-hero relative overflow-hidden py-12 text-white">
        <div className="pointer-events-none absolute inset-0 dot-pattern opacity-35" />
        <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full glass-dark px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-300">
              <Lock className="h-3.5 w-3.5" />
              Operator Console
            </span>
            <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
              Admin Dashboard
            </h1>
          </div>
          {token && (
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full glass-dark px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/15"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {!token ? (
          <form
            onSubmit={handleLogin}
            className="mx-auto max-w-md space-y-4 rounded-[2rem] border border-bob-line bg-white p-8 shadow-soft"
          >
            <h2 className="text-center font-display text-2xl font-extrabold text-bob-navy">
              Sign in as Burhan SK
            </h2>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-bob-navy">Username</label>
              <input
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none focus:border-bob-orange focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-bob-navy">Password</label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none focus:border-bob-orange focus:bg-white"
              />
            </div>
            {authError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                {authError}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-bob-orange px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:bg-bob-orangeDark disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              Access Dashboard
            </button>
            <p className="text-center text-xs text-bob-navy/50">
              Default credentials: <code>burhan</code> / <code>bobcsp@2026</code>
            </p>
          </form>
        ) : (
          <div className="space-y-6">
            {stats && (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: 'Total Requests', val: stats.totalRequests, cls: 'bg-white border-bob-line' },
                  { label: 'Pending', val: stats.pendingRequests, cls: 'bg-amber-50 border-amber-200 text-amber-800' },
                  { label: 'Completed', val: stats.completedRequests, cls: 'bg-emerald-50 border-emerald-200 text-emerald-800' },
                  { label: 'Active Notices', val: stats.activeNotices, cls: 'bg-white border-bob-line' },
                ].map((card) => (
                  <div key={card.label} className={`rounded-3xl border p-5 shadow-card ${card.cls}`}>
                    <p className="text-[11px] font-bold uppercase tracking-wider opacity-65">
                      {card.label}
                    </p>
                    <p className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                      {card.val}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                <button
                  onClick={() => setTab('requests')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold ${
                    tab === 'requests' ? 'bg-bob-navy text-white' : 'bg-white border border-bob-line text-bob-navy'
                  }`}
                >
                  <ClipboardList className="h-3.5 w-3.5" />
                  Requests ({requests.length})
                </button>
                <button
                  onClick={() => setTab('notices')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold ${
                    tab === 'notices' ? 'bg-bob-navy text-white' : 'bg-white border border-bob-line text-bob-navy'
                  }`}
                >
                  <Bell className="h-3.5 w-3.5" />
                  Notices ({notices.length})
                </button>
              </div>
              <div className="flex items-center gap-2">
                {tab === 'requests' && (
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="rounded-full border border-bob-line bg-white px-4 py-2 text-xs font-bold outline-none"
                  >
                    <option value="ALL">All Statuses</option>
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s.replace('_', ' ')}
                      </option>
                    ))}
                  </select>
                )}
                <button
                  onClick={() => loadAll(token, filter)}
                  className="rounded-full border border-bob-line bg-white p-2.5 text-bob-navy transition hover:bg-bob-ivory"
                >
                  <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            {tab === 'requests' ? (
              <div className="space-y-3">
                {requests.map((r) => (
                  <AdminRequestCard
                    key={r.id}
                    item={r}
                    saving={savingId === r.id}
                    onSave={handleSave}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-5">
                <form
                  onSubmit={handleCreateNotice}
                  className="space-y-3 rounded-3xl border border-bob-line bg-white p-6 shadow-card"
                >
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      required
                      value={nTitle}
                      onChange={(e) => setNTitle(e.target.value)}
                      placeholder="Notice title"
                      className="rounded-xl border border-bob-line bg-bob-ivory px-4 py-2.5 text-sm outline-none sm:col-span-2"
                    />
                    <select
                      value={nBadge}
                      onChange={(e) => setNBadge(e.target.value)}
                      className="rounded-xl border border-bob-line bg-bob-ivory px-4 py-2.5 text-sm outline-none"
                    >
                      <option value="IMPORTANT">IMPORTANT</option>
                      <option value="CAMP">CAMP</option>
                      <option value="UPDATE">UPDATE</option>
                      <option value="INFO">INFO</option>
                    </select>
                  </div>
                  <textarea
                    required
                    rows={2}
                    value={nContent}
                    onChange={(e) => setNContent(e.target.value)}
                    placeholder="Announcement text shown in the live ticker..."
                    className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-2.5 text-sm outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full bg-bob-orange px-5 py-2.5 text-xs font-bold text-white"
                  >
                    <Plus className="h-4 w-4" />
                    Publish Notice
                  </button>
                </form>

                <div className="grid gap-3 md:grid-cols-2">
                  {notices.map((n) => (
                    <div
                      key={n.id}
                      className="flex items-start justify-between gap-4 rounded-2xl border border-bob-line bg-white p-5 shadow-sm"
                    >
                      <div>
                        <span className="rounded-full bg-bob-orangeSoft px-2.5 py-0.5 text-[10px] font-bold text-bob-orangeDark">
                          {n.badge}
                        </span>
                        <h4 className="mt-2 font-display text-sm font-bold text-bob-navy">
                          {n.title}
                        </h4>
                        <p className="mt-1 text-xs text-bob-navy/65">{n.content}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteNotice(n.id)}
                        className="rounded-xl p-2 text-red-500 transition hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

function AdminRequestCard({
  item,
  saving,
  onSave,
}: {
  item: ServiceRequestItem;
  saving: boolean;
  onSave: (req: ServiceRequestItem, status: RequestStatus, remarks: string) => void;
}) {
  const [status, setStatus] = useState<RequestStatus>(item.status);
  const [remarks, setRemarks] = useState(item.adminRemarks || '');

  return (
    <div className="rounded-3xl border border-bob-line bg-white p-5 shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-extrabold tracking-widest text-bob-orangeDark">
            {item.referenceCode}
          </p>
          <h4 className="font-display text-base font-bold text-bob-navy">
            {item.customerName} — <span className="font-medium">{item.serviceTitle}</span>
          </h4>
          <p className="mt-0.5 text-xs text-bob-navy/60">
            Phone: {item.phoneNumber}
            {item.villageOrArea ? ` · ${item.villageOrArea}` : ''}
            {item.preferredDate ? ` · Visit: ${item.preferredDate}` : ''}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as RequestStatus)}
            className="rounded-xl border border-bob-line bg-bob-ivory px-3 py-2 text-xs font-bold outline-none"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.replace('_', ' ')}
              </option>
            ))}
          </select>
          <button
            disabled={saving}
            onClick={() => onSave(item, status, remarks)}
            className="rounded-xl bg-bob-navy px-4 py-2 text-xs font-bold text-white transition hover:bg-bob-orange disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Update'}
          </button>
        </div>
      </div>
      <input
        value={remarks}
        onChange={(e) => setRemarks(e.target.value)}
        placeholder="Officer remarks visible on customer tracking page..."
        className="mt-3 w-full rounded-xl border border-bob-line bg-bob-ivory px-3.5 py-2.5 text-xs outline-none focus:border-bob-orange focus:bg-white"
      />
    </div>
  );
}

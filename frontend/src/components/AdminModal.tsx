import { useCallback, useEffect, useState } from 'react';
import {
  Bell,
  ClipboardList,
  Loader2,
  LogOut,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { api } from '../lib/api';
import type { CspStats, Notice, RequestStatus, ServiceRequestItem } from '../types';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  onDataChanged: () => void;
}

const STATUS_OPTIONS: RequestStatus[] = [
  'PENDING',
  'IN_REVIEW',
  'READY',
  'COMPLETED',
  'CANCELLED',
];

export default function AdminModal({ open, onClose, onDataChanged }: AdminModalProps) {
  const [token, setToken] = useState(() => sessionStorage.getItem('bob_csp_token') || '');
  const [username, setUsername] = useState('burhan');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  const [tab, setTab] = useState<'requests' | 'notices'>('requests');
  const [stats, setStats] = useState<CspStats | null>(null);
  const [requests, setRequests] = useState<ServiceRequestItem[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [savingId, setSavingId] = useState<number | null>(null);

  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeContent, setNewNoticeContent] = useState('');
  const [newNoticeBadge, setNewNoticeBadge] = useState('IMPORTANT');

  const loadDashboard = useCallback(async (activeToken: string, filter: string) => {
    setLoading(true);
    try {
      const [s, r, n] = await Promise.all([
        api.adminStats(activeToken),
        api.adminRequests(activeToken, filter),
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
    if (open && token) {
      loadDashboard(token, statusFilter);
    }
  }, [open, token, statusFilter, loadDashboard]);

  if (!open) return null;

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
      setAuthError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      await api.adminLogout(token).catch(() => {});
    }
    sessionStorage.removeItem('bob_csp_token');
    setToken('');
    setRequests([]);
    setNotices([]);
  };

  const handleUpdate = async (req: ServiceRequestItem, status: RequestStatus, remarks: string) => {
    setSavingId(req.id);
    try {
      await api.adminUpdateStatus(token, req.id, status, remarks);
      await loadDashboard(token, statusFilter);
      onDataChanged();
    } finally {
      setSavingId(null);
    }
  };

  const handleCreateNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle.trim() || !newNoticeContent.trim()) return;
    await api.adminCreateNotice(token, newNoticeTitle, newNoticeContent, newNoticeBadge);
    setNewNoticeTitle('');
    setNewNoticeContent('');
    await loadDashboard(token, statusFilter);
    onDataChanged();
  };

  const handleDeleteNotice = async (id: number) => {
    await api.adminDeleteNotice(token, id);
    await loadDashboard(token, statusFilter);
    onDataChanged();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-bob-navy/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] border border-bob-line bg-white shadow-soft"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-bob-line bg-bob-navy px-6 py-4 text-white">
          <div>
            <h3 className="font-display text-lg font-bold">Burhan SK · CSP Admin Console</h3>
            <p className="text-xs text-white/65">
              Manage customer service requests and branch notices
            </p>
          </div>
          <div className="flex items-center gap-2">
            {token && (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            )}
            <button
              onClick={onClose}
              className="rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
              aria-label="Close admin panel"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {!token ? (
            <form onSubmit={handleLogin} className="mx-auto max-w-sm space-y-4 py-8">
              <div className="text-center">
                <h4 className="font-display text-2xl font-extrabold text-bob-navy">
                  Admin Sign In
                </h4>
                <p className="mt-1 text-xs text-bob-navy/60">
                  Authorized CSP operator access only
                </p>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-bob-navy">
                  Username
                </label>
                <input
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-xl border border-bob-line bg-bob-ivory px-4 py-3 text-sm outline-none focus:border-bob-orange focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-bob-navy">
                  Password
                </label>
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-bob-orange px-5 py-3 text-sm font-semibold text-white transition hover:bg-bob-orangeDark disabled:opacity-60"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                Sign In to Dashboard
              </button>
              <p className="text-center text-[11px] text-bob-navy/45">
                Default demo login: <code>burhan</code> / <code>bobcsp@2026</code>
              </p>
            </form>
          ) : (
            <div className="space-y-6">
              {stats && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl border border-bob-line bg-bob-ivory p-4">
                    <p className="text-[11px] font-semibold uppercase text-bob-navy/50">Total</p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-bob-navy">
                      {stats.totalRequests}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                    <p className="text-[11px] font-semibold uppercase text-amber-700">Pending</p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-amber-800">
                      {stats.pendingRequests}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                    <p className="text-[11px] font-semibold uppercase text-emerald-700">
                      Completed
                    </p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-emerald-800">
                      {stats.completedRequests}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-bob-line bg-bob-ivory p-4">
                    <p className="text-[11px] font-semibold uppercase text-bob-navy/50">Notices</p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-bob-navy">
                      {stats.activeNotices}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bob-line pb-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => setTab('requests')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ${
                      tab === 'requests'
                        ? 'bg-bob-navy text-white'
                        : 'bg-bob-ivory text-bob-navy/70 hover:text-bob-navy'
                    }`}
                  >
                    <ClipboardList className="h-3.5 w-3.5" />
                    Service Requests
                  </button>
                  <button
                    onClick={() => setTab('notices')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ${
                      tab === 'notices'
                        ? 'bg-bob-navy text-white'
                        : 'bg-bob-ivory text-bob-navy/70 hover:text-bob-navy'
                    }`}
                  >
                    <Bell className="h-3.5 w-3.5" />
                    Notices
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {tab === 'requests' && (
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="rounded-full border border-bob-line bg-bob-ivory px-3 py-1.5 text-xs font-semibold outline-none"
                    >
                      <option value="ALL">All Statuses</option>
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s.replace('_', ' ')}
                        </option>
                      ))}
                    </select>
                  )}
                  <button
                    onClick={() => loadDashboard(token, statusFilter)}
                    className="rounded-full border border-bob-line p-2 text-bob-navy/70 transition hover:bg-bob-ivory"
                    aria-label="Refresh"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

              {tab === 'requests' ? (
                <div className="space-y-3">
                  {requests.length === 0 ? (
                    <p className="py-8 text-center text-sm text-bob-navy/50">
                      No requests found for this filter.
                    </p>
                  ) : (
                    requests.map((req) => (
                      <RequestRow
                        key={req.id}
                        item={req}
                        saving={savingId === req.id}
                        onSave={handleUpdate}
                      />
                    ))
                  )}
                </div>
              ) : (
                <div className="space-y-5">
                  <form
                    onSubmit={handleCreateNotice}
                    className="space-y-3 rounded-2xl border border-bob-line bg-bob-ivory p-4"
                  >
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        required
                        value={newNoticeTitle}
                        onChange={(e) => setNewNoticeTitle(e.target.value)}
                        placeholder="Notice title"
                        className="rounded-xl border border-bob-line bg-white px-3.5 py-2.5 text-sm outline-none sm:col-span-2"
                      />
                      <select
                        value={newNoticeBadge}
                        onChange={(e) => setNewNoticeBadge(e.target.value)}
                        className="rounded-xl border border-bob-line bg-white px-3.5 py-2.5 text-sm outline-none"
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
                      value={newNoticeContent}
                      onChange={(e) => setNewNoticeContent(e.target.value)}
                      placeholder="Short announcement shown in the website banner..."
                      className="w-full rounded-xl border border-bob-line bg-white px-3.5 py-2.5 text-sm outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-full bg-bob-orange px-5 py-2 text-xs font-semibold text-white transition hover:bg-bob-orangeDark"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Publish Notice
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    {notices.map((n) => (
                      <div
                        key={n.id}
                        className="flex items-start justify-between gap-4 rounded-2xl border border-bob-line bg-white p-4"
                      >
                        <div>
                          <span className="rounded-full bg-bob-orangeSoft px-2.5 py-0.5 text-[10px] font-bold text-bob-orangeDark">
                            {n.badge}
                          </span>
                          <h4 className="mt-1.5 text-sm font-bold text-bob-navy">{n.title}</h4>
                          <p className="mt-0.5 text-xs text-bob-navy/65">{n.content}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteNotice(n.id)}
                          className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                          aria-label="Delete notice"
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
        </div>
      </div>
    </div>
  );
}

function RequestRow({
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
    <div className="rounded-2xl border border-bob-line bg-bob-ivory/60 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold tracking-wider text-bob-orangeDark">
            {item.referenceCode}
          </p>
          <h4 className="text-sm font-bold text-bob-navy">
            {item.customerName} — <span className="font-medium">{item.serviceTitle}</span>
          </h4>
          <p className="mt-0.5 text-xs text-bob-navy/65">
            Phone: {item.phoneNumber}
            {item.villageOrArea ? ` · ${item.villageOrArea}` : ''}
            {item.preferredDate ? ` · Visit: ${item.preferredDate} (${item.preferredSlot || ''})` : ''}
          </p>
          {item.message && (
            <p className="mt-1.5 text-xs italic text-bob-navy/60">"{item.message}"</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as RequestStatus)}
            className="rounded-lg border border-bob-line bg-white px-3 py-1.5 text-xs font-semibold outline-none"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s.replace('_', ' ')}
              </option>
            ))}
          </select>
          <button
            disabled={saving}
            onClick={() => onSave(item, status, remarks)}
            className="rounded-lg bg-bob-navy px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-bob-orange disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>

      <input
        value={remarks}
        onChange={(e) => setRemarks(e.target.value)}
        placeholder="Add officer remarks for customer tracking..."
        className="mt-3 w-full rounded-xl border border-bob-line bg-white px-3 py-2 text-xs outline-none focus:border-bob-orange"
      />
    </div>
  );
}

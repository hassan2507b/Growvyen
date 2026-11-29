import React, { useEffect, useState, useMemo } from 'react';
import {
  ShieldCheck,
  LogOut,
  ArrowLeft,
  RefreshCw,
  Search,
  Users,
  Briefcase,
  Clock,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  Trash2,
  Save,
  ExternalLink,
  Inbox,
  Sparkles,
} from 'lucide-react';
import {
  getAdminDashboard,
  updateAdminRequest,
  deleteAdminRequest,
  deleteAdminClient,
} from '../lib/api';

const STATUS_META = {
  pending: {
    label: 'Pending',
    pill: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  },
  in_progress: {
    label: 'In Progress',
    pill: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
  },
  completed: {
    label: 'Completed',
    pill: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  },
  archived: {
    label: 'Archived',
    pill: 'bg-neutral-500/15 text-neutral-300 border-neutral-500/35',
  },
};

export default function AdminPanel({ adminUser, onBackToPortfolio, onLogout, onShowToast }) {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRequests: 0,
    pendingRequests: 0,
    inProgressRequests: 0,
    completedRequests: 0,
    totalClients: 0,
  });
  const [requests, setRequests] = useState([]);
  const [clients, setClients] = useState([]);

  const [activeTab, setActiveTab] = useState('requests');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const [editStatus, setEditStatus] = useState('pending');
  const [editNote, setEditNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [confirmDeleteClientId, setConfirmDeleteClientId] = useState(null);

  const loadDashboard = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const data = await getAdminDashboard();
      setStats(data.stats || {});
      const list = data.requests || [];
      setRequests(list);
      setClients(data.clients || []);
      if (list.length > 0) {
        setSelectedId((prev) => (prev && list.some((r) => r.id === prev) ? prev : list[0].id));
      } else {
        setSelectedId(null);
      }
    } catch (err) {
      if (onShowToast) onShowToast(err.message || 'Failed to load admin dashboard', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const filteredRequests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return requests.filter((req) => {
      if (statusFilter === 'hiring') {
        if (!req.engagement_type || req.engagement_type === 'Project Inquiry') return false;
      } else if (statusFilter !== 'all' && req.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        req.client_name.toLowerCase().includes(q) ||
        req.client_email.toLowerCase().includes(q) ||
        req.service_type.toLowerCase().includes(q) ||
        (req.engagement_type || '').toLowerCase().includes(q) ||
        (req.company_or_role || '').toLowerCase().includes(q) ||
        req.message.toLowerCase().includes(q)
      );
    });
  }, [requests, statusFilter, searchQuery]);

  const filteredClients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return clients;
    return clients.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        (c.phone || '').toLowerCase().includes(q)
    );
  }, [clients, searchQuery]);

  const selectedRequest = useMemo(
    () => requests.find((r) => r.id === selectedId) || null,
    [requests, selectedId]
  );

  useEffect(() => {
    if (selectedRequest) {
      setEditStatus(selectedRequest.status);
      setEditNote(selectedRequest.admin_note || '');
      setConfirmDeleteId(null);
    }
  }, [selectedRequest]);

  const handleSaveRequest = async () => {
    if (!selectedRequest) return;
    setSaving(true);
    try {
      const res = await updateAdminRequest(selectedRequest.id, {
        status: editStatus,
        admin_note: editNote,
      });
      setRequests((prev) => prev.map((r) => (r.id === selectedRequest.id ? res.request : r)));
      await loadDashboard(true);
      if (onShowToast) onShowToast(`Request #${selectedRequest.id} updated!`, 'success');
    } catch (err) {
      if (onShowToast) onShowToast(err.message || 'Failed to update request', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteRequest = async (id) => {
    try {
      await deleteAdminRequest(id);
      setConfirmDeleteId(null);
      await loadDashboard(true);
      if (onShowToast) onShowToast(`Request #${id} deleted.`, 'success');
    } catch (err) {
      if (onShowToast) onShowToast(err.message || 'Failed to delete request', 'error');
    }
  };

  const handleDeleteClient = async (id) => {
    try {
      await deleteAdminClient(id);
      setConfirmDeleteClientId(null);
      await loadDashboard(true);
      if (onShowToast) onShowToast('Client removed from database.', 'success');
    } catch (err) {
      if (onShowToast) onShowToast(err.message || 'Failed to remove client', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-white font-sans">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 bg-[#0b0c12]/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-[#f5a623]/70 bg-[#0d0e14] shadow-[0_0_15px_rgba(245,166,35,0.35)] shrink-0">
              <img src="/images/logo-nav.png" alt="Hassan Qurban" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-extrabold text-sm sm:text-base tracking-wide text-white uppercase">
                  HASSAN <span className="text-[#f5a623]">ADMIN PANEL</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  <ShieldCheck className="w-3 h-3" />
                  Authenticated
                </span>
              </div>
              <p className="text-[11px] text-neutral-400">{adminUser?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => loadDashboard()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-neutral-200 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#f5a623] ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              onClick={onBackToPortfolio}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-[#f5a623]/15 border border-white/15 hover:border-[#f5a623]/50 text-xs font-medium text-white hover:text-[#f5a623] transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>User Panel</span>
            </button>

            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-xs font-semibold text-rose-300 transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-7">
        {/* Stats Row */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {[
            { label: 'Total Requests', value: stats.totalRequests, icon: Inbox, accent: 'text-[#f5a623]' },
            { label: 'Pending Review', value: stats.pendingRequests, icon: Clock, accent: 'text-amber-400' },
            { label: 'In Progress', value: stats.inProgressRequests, icon: Sparkles, accent: 'text-sky-400' },
            { label: 'Completed', value: stats.completedRequests, icon: CheckCircle2, accent: 'text-emerald-400' },
            { label: 'Logged-in Clients', value: stats.totalClients, icon: Users, accent: 'text-purple-400' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl bg-gradient-to-b from-[#13141d] to-[#0b0c11] border border-white/10 p-4 flex items-center justify-between"
              >
                <div>
                  <p className="text-[11px] text-neutral-400 font-medium">{stat.label}</p>
                  <p className="font-heading font-black text-2xl sm:text-3xl text-white mt-1">
                    {stat.value ?? 0}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Icon className={`w-5 h-5 ${stat.accent}`} />
                </div>
              </div>
            );
          })}
        </section>

        {/* Controls Bar: Tabs + Search + Filter */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 p-1 rounded-xl bg-[#11121a] border border-white/10 self-start">
            <button
              onClick={() => setActiveTab('requests')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'requests'
                  ? 'bg-[#f5a623] text-black shadow-[0_0_15px_rgba(245,166,35,0.35)]'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Work Requests ({requests.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('clients')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'clients'
                  ? 'bg-[#f5a623] text-black shadow-[0_0_15px_rgba(245,166,35,0.35)]'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Clients / Logins ({clients.length})</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {activeTab === 'requests' && (
              <div className="flex flex-wrap items-center gap-1.5">
                {['all', 'hiring', 'pending', 'in_progress', 'completed', 'archived'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
                      statusFilter === st
                        ? 'bg-[#f5a623]/20 text-[#f5a623] border-[#f5a623]/50'
                        : 'bg-white/5 text-neutral-400 border-white/10 hover:text-white'
                    }`}
                  >
                    {st === 'all' ? 'All' : st === 'hiring' ? 'Hiring' : STATUS_META[st].label}
                  </button>
                ))}
              </div>
            )}

            <div className="relative min-w-[220px] flex-1 sm:flex-initial">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, email, service..."
                className="w-full bg-[#12131c] border border-white/10 rounded-full pl-9 pr-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#f5a623]"
              />
            </div>
          </div>
        </section>

        {loading ? (
          <div className="rounded-2xl bg-[#11121a] border border-white/10 p-16 flex items-center justify-center gap-3 text-neutral-400">
            <Loader2 className="w-5 h-5 animate-spin text-[#f5a623]" />
            <span className="text-sm">Loading database records...</span>
          </div>
        ) : activeTab === 'requests' ? (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Requests List */}
            <div className="lg:col-span-5 space-y-3">
              {filteredRequests.length === 0 ? (
                <div className="rounded-2xl bg-[#11121a] border border-dashed border-white/10 p-10 text-center">
                  <Inbox className="w-9 h-9 text-[#f5a623]/50 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-white">No work requests found</p>
                  <p className="text-xs text-neutral-400 mt-1">
                    Submissions from your User Panel will appear here automatically.
                  </p>
                </div>
              ) : (
                filteredRequests.map((req) => {
                  const meta = STATUS_META[req.status] || STATUS_META.pending;
                  const isSelected = selectedRequest?.id === req.id;
                  return (
                    <button
                      key={req.id}
                      onClick={() => setSelectedId(req.id)}
                      className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#171825] border-[#f5a623] shadow-[0_0_25px_rgba(245,166,35,0.18)]'
                          : 'bg-[#101119] border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <div className="min-w-0">
                          <h3 className="font-heading font-bold text-sm text-white truncate">
                            {req.client_name}
                          </h3>
                          <p className="text-[11px] text-neutral-400 truncate">{req.client_email}</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border shrink-0 ${meta.pill}`}>
                          {meta.label}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 mb-2">
                        {req.engagement_type && req.engagement_type !== 'Project Inquiry' && (
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/35 font-semibold">
                            {req.engagement_type}
                          </span>
                        )}
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#f5a623]/15 text-[#f5a623] font-medium">
                          {req.service_type}
                        </span>
                        <span className="text-[10px] text-neutral-400">
                          {req.budget}
                        </span>
                      </div>

                      <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed">
                        {req.message}
                      </p>

                      <div className="flex items-center justify-between text-[10px] text-neutral-500 mt-3 pt-2 border-t border-white/5">
                        <span>Request #{req.id}</span>
                        <span>{new Date(req.created_at).toLocaleString()}</span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Request Inspector */}
            <div className="lg:col-span-7">
              {selectedRequest ? (
                <div className="rounded-2xl bg-gradient-to-b from-[#141520] to-[#0b0c11] border border-white/10 p-6 space-y-5 sticky top-24">
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-white/10">
                    <div>
                      <span className="text-[11px] font-semibold text-[#f5a623] uppercase tracking-wider">
                        Work Request #{selectedRequest.id}
                      </span>
                      <h2 className="font-heading font-black text-2xl text-white mt-0.5">
                        {selectedRequest.client_name}
                      </h2>
                      <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-neutral-300">
                        <span className="inline-flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-[#f5a623]" />
                          {selectedRequest.client_email}
                        </span>
                        {selectedRequest.client_phone && (
                          <span className="inline-flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-[#f5a623]" />
                            {selectedRequest.client_phone}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`mailto:${selectedRequest.client_email}?subject=${encodeURIComponent(
                          `Re: Your ${selectedRequest.service_type} Request`
                        )}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-neutral-200 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#f5a623]" />
                        <span>Email</span>
                      </a>

                      {selectedRequest.client_phone && (
                        <a
                          href={`https://wa.me/${selectedRequest.client_phone.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-xs text-emerald-300 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Metadata Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                      <span className="block text-[10px] text-neutral-400">Engagement</span>
                      <span className="text-xs font-bold text-purple-300">
                        {selectedRequest.engagement_type || 'Project Inquiry'}
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                      <span className="block text-[10px] text-neutral-400">Service / Role</span>
                      <span className="text-xs font-bold text-[#f5a623]">{selectedRequest.service_type}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                      <span className="block text-[10px] text-neutral-400">Budget</span>
                      <span className="text-xs font-bold text-white">{selectedRequest.budget}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                      <span className="block text-[10px] text-neutral-400">Submitted</span>
                      <span className="text-xs font-medium text-neutral-200">
                        {new Date(selectedRequest.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {selectedRequest.company_or_role && (
                    <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/25 text-xs text-purple-200">
                      <span className="font-semibold text-purple-300">Company / Role: </span>
                      {selectedRequest.company_or_role}
                    </div>
                  )}

                  {/* Full Message */}
                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                      Client Project Requirements
                    </label>
                    <div className="rounded-xl bg-[#0c0d13] border border-white/10 p-4 text-xs sm:text-sm text-neutral-200 leading-relaxed whitespace-pre-line">
                      {selectedRequest.message}
                    </div>
                  </div>

                  {/* Status + Admin Reply Editor */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-white/10">
                    <div>
                      <label className="block text-[11px] font-medium text-neutral-400 mb-1.5">
                        Project Status
                      </label>
                      <select
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value)}
                        className="w-full bg-[#161722] border border-white/15 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#f5a623]"
                      >
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-medium text-neutral-400 mb-1.5">
                        Admin Note / Reply (Visible to Client in "My Requests")
                      </label>
                      <textarea
                        rows={3}
                        value={editNote}
                        onChange={(e) => setEditNote(e.target.value)}
                        placeholder="Write an update or quote for this client..."
                        className="w-full bg-[#161722] border border-white/15 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#f5a623] resize-none"
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    {confirmDeleteId === selectedRequest.id ? (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-rose-300">Delete permanently?</span>
                        <button
                          onClick={() => handleDeleteRequest(selectedRequest.id)}
                          className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer"
                        >
                          Yes, Delete
                        </button>
                        <button
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-3 py-1.5 rounded-lg bg-white/10 text-neutral-300 text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmDeleteId(selectedRequest.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-xs font-medium text-rose-300 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}

                    <button
                      onClick={handleSaveRequest}
                      disabled={saving}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#f5a623] hover:bg-[#ffb830] disabled:opacity-60 text-black font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(245,166,35,0.3)] transition-all cursor-pointer"
                    >
                      {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      <span>Save Status &amp; Reply</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-[#11121a] border border-white/10 p-12 text-center text-neutral-400 text-sm">
                  Select a work request on the left to inspect and manage it.
                </div>
              )}
            </div>
          </section>
        ) : (
          /* Clients / User Logins Table */
          <section className="rounded-2xl bg-[#11121a] border border-white/10 overflow-hidden">
            {filteredClients.length === 0 ? (
              <div className="p-12 text-center">
                <Users className="w-9 h-9 text-[#f5a623]/50 mx-auto mb-2" />
                <p className="text-sm font-semibold text-white">No logged-in clients yet</p>
                <p className="text-xs text-neutral-400 mt-1">
                  Clients who sign in with their email on the portfolio will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.02] text-[11px] uppercase tracking-wider text-neutral-400">
                      <th className="py-3.5 px-5">Client</th>
                      <th className="py-3.5 px-5">Email</th>
                      <th className="py-3.5 px-5">Phone</th>
                      <th className="py-3.5 px-5">Requests</th>
                      <th className="py-3.5 px-5">Logins</th>
                      <th className="py-3.5 px-5">Last Login</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-xs">
                    {filteredClients.map((client) => (
                      <tr key={client.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3.5 px-5 font-semibold text-white">{client.name}</td>
                        <td className="py-3.5 px-5 text-[#f5a623] font-mono">{client.email}</td>
                        <td className="py-3.5 px-5 text-neutral-300">{client.phone || '—'}</td>
                        <td className="py-3.5 px-5">
                          <span className="px-2 py-0.5 rounded-full bg-[#f5a623]/15 text-[#f5a623] font-semibold">
                            {client.request_count}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-neutral-300">{client.login_count}</td>
                        <td className="py-3.5 px-5 text-neutral-400">
                          {new Date(client.last_login_at).toLocaleString()}
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              onClick={() => {
                                setActiveTab('requests');
                                setStatusFilter('all');
                                setSearchQuery(client.email);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-200 cursor-pointer"
                            >
                              View Requests
                            </button>

                            {confirmDeleteClientId === client.id ? (
                              <button
                                onClick={() => handleDeleteClient(client.id)}
                                className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold cursor-pointer"
                              >
                                Confirm
                              </button>
                            ) : (
                              <button
                                onClick={() => setConfirmDeleteClientId(client.id)}
                                className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 cursor-pointer"
                                title="Delete client"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

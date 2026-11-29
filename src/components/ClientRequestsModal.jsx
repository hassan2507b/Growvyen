import React, { useEffect, useState } from 'react';
import { X, Clock, CheckCircle2, Loader2, Briefcase, MessageSquare, RefreshCw } from 'lucide-react';
import { getMyRequests } from '../lib/api';

const STATUS_BADGES = {
  pending: {
    label: 'Pending Review',
    classes: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  },
  in_progress: {
    label: 'In Progress',
    classes: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
  },
  completed: {
    label: 'Completed',
    classes: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
  },
  archived: {
    label: 'Archived',
    classes: 'bg-neutral-500/15 text-neutral-300 border-neutral-500/35',
  },
};

export default function ClientRequestsModal({ isOpen, user, onClose }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchMine = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getMyRequests();
      setRequests(data.requests || []);
    } catch (err) {
      setError(err.message || 'Could not load your requests.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && user) {
      fetchMine();
    }
  }, [isOpen, user]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="fixed inset-0 -z-10" onClick={onClose} />

      <div className="relative w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl bg-gradient-to-b from-[#141520] to-[#0a0b10] border border-[#f5a623]/40 shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <h2 className="font-heading font-black text-xl text-white">
              My Project <span className="text-[#f5a623]">Requests</span>
            </h2>
            <p className="text-xs text-neutral-400">
              Signed in as <span className="text-neutral-200 font-medium">{user.email}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchMine}
              title="Refresh"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-[#f5a623] transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onClose}
              aria-label="Close my requests"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#f5a623] hover:text-black flex items-center justify-center text-neutral-300 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {loading ? (
            <div className="flex items-center justify-center py-12 text-neutral-400 gap-2 text-sm">
              <Loader2 className="w-4 h-4 animate-spin text-[#f5a623]" />
              <span>Loading your submissions...</span>
            </div>
          ) : error ? (
            <div className="p-4 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs">
              {error}
            </div>
          ) : requests.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl bg-white/[0.02]">
              <Briefcase className="w-8 h-8 text-[#f5a623]/60 mx-auto mb-2" />
              <p className="text-sm font-semibold text-white mb-1">No work requests yet</p>
              <p className="text-xs text-neutral-400">
                Use the Get In Touch / Request Work form to submit your first project.
              </p>
            </div>
          ) : (
            requests.map((req) => {
              const badge = STATUS_BADGES[req.status] || STATUS_BADGES.pending;
              return (
                <div
                  key={req.id}
                  className="rounded-xl bg-[#13141f] border border-white/10 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {req.engagement_type && req.engagement_type !== 'Project Inquiry' && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-500/15 text-purple-300 border border-purple-500/35">
                          {req.engagement_type}
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#f5a623]/15 text-[#f5a623] border border-[#f5a623]/30">
                        {req.service_type}
                      </span>
                      <span className="text-[11px] text-neutral-400">
                        Budget: <span className="text-neutral-200">{req.budget}</span>
                      </span>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badge.classes}`}>
                      {badge.label}
                    </span>
                  </div>

                  {req.company_or_role && (
                    <p className="text-[11px] text-purple-300 font-medium">
                      Company / Role: {req.company_or_role}
                    </p>
                  )}

                  <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed whitespace-pre-line">
                    {req.message}
                  </p>

                  {req.admin_note && (
                    <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-200">
                      <div className="flex items-center gap-1.5 font-semibold text-emerald-400 mb-1">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Reply from Hassan Qurban</span>
                      </div>
                      <p className="whitespace-pre-line">{req.admin_note}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[11px] text-neutral-500 pt-2 border-t border-white/5">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Submitted {new Date(req.created_at).toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1 text-emerald-400/80">
                      <CheckCircle2 className="w-3 h-3" />
                      Saved in database (#{req.id})
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

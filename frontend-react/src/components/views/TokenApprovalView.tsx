import React, { useEffect, useState } from 'react';
import { Sparkles, CheckCircle2, XCircle, Clock, AlertTriangle, ShieldCheck, Mail } from 'lucide-react';

interface TokenApprovalViewProps {
  token: string;
}

export const TokenApprovalView: React.FC<TokenApprovalViewProps> = ({ token }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any>(null);
  const [signatureName, setSignatureName] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchDetails = async () => {
    try {
      // @ts-ignore
      const API_BASE = import.meta.env.VITE_API_URL || '';
      const token_header = localStorage.getItem('admin_token');
      const res = await fetch(`${API_BASE}/api/approvals/token/${token}`, {
        headers: token_header ? { 'Authorization': `Bearer ${token_header}` } : {},
      });
      if (res.status === 403) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || 'Your account role does not have permission to view this approval.');
      }
      if (!res.ok) {
        throw new Error('This link is invalid or expired.');
      }
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      setError(err.message || 'Failed to load approval request.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [token]);

  const handleSubmit = async (action: 'approve' | 'reject') => {
    if (!signatureName.trim()) {
      alert('Please enter your signature name to authorize.');
      return;
    }
    if (!confirmed) {
      alert('Please check the confirmation box.');
      return;
    }
    setSubmitting(true);
    try {
      const commentWithSignature = `Approved by ${signatureName}. Comment: ${comment || 'None'}`;
      // @ts-ignore
      const API_BASE = import.meta.env.VITE_API_URL || '';
      const token_header = localStorage.getItem('admin_token');
      const res = await fetch(`${API_BASE}/api/approvals/${token}/decide`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token_header ? { 'Authorization': `Bearer ${token_header}` } : {}),
        },
        body: JSON.stringify({ action, comment: commentWithSignature })
      });
      if (res.status === 403) {
        const errJson = await res.json().catch(() => ({}));
        alert(errJson.error || 'Your account does not have permission to approve this domain.');
      } else if (res.ok) {
        alert(action === 'approve' ? 'Workflow stage successfully authorized!' : 'Workflow stage rejected and sent back.');
        await fetchDetails(); // reload to get read-only state
      } else {
        const errJson = await res.json();
        alert(errJson.error || 'Failed to submit decision');
      }
    } catch (e: any) {
      alert(e.message || 'Failed to submit decision');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F0F6FA] dark:bg-[#0B131E] flex flex-col items-center justify-center p-4">
        <span className="w-8 h-8 border-4 border-[#1769AA] border-t-transparent rounded-full animate-spin" />
        <span className="text-[#63798B] dark:text-[#8EA4B8] font-mono text-xs mt-3">Verifying Secure Access Token...</span>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#F0F6FA] dark:bg-[#0B131E] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-2xl p-6 text-center space-y-4 shadow-sm animate-in fade-in zoom-in-95">
          <div className="mx-auto w-12 h-12 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 flex items-center justify-center text-[#D9535D]">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h2 className="text-base font-bold text-[#142D43] dark:text-[#F0F6FA]">Access Denied / Expired</h2>
          <p className="text-xs text-[#63798B] dark:text-[#8EA4B8] leading-relaxed">
            {error || 'The cryptographic token provided is either invalid, already signed, or has expired. Please check your notification link.'}
          </p>
        </div>
      </div>
    );
  }

  const { step, document, operator, diffItems } = data;
  const isDecided = step.status === 'approved' || step.status === 'rejected';

  // Retrieve country metadata
  const countryFlags: Record<string, string> = {
    'Saudi Arabia': '🇸🇦',
    'Germany': '🇩🇪',
    'United Kingdom': '🇬🇧',
    'United States': '🇺🇸',
    'United Arab Emirates': '🇦🇪',
    'Netherlands': '🇳🇱',
    'Kuwait': '🇰🇼',
    'Bahrain': '🇧🇭',
    'Qatar': '🇶🇦',
    'Oman': '🇴🇲',
    'India': '🇮🇳',
    'France': '🇫🇷',
    'Singapore': '🇸🇬',
    'Switzerland': '🇨🇭'
  };
  const flag = countryFlags[operator.country] || '🌐';

  return (
    <div className="min-h-screen bg-[#F0F6FA] dark:bg-[#0B131E] text-[#142D43] dark:text-[#F0F6FA] py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-4xl mx-auto space-y-6 relative z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Brand Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] border border-[#A7D8F0]/40 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-sm tracking-tight text-[#142D43] dark:text-[#F0F6FA] block">MOBILEUM</span>
              <span className="text-[10px] text-[#1769AA] dark:text-[#43C6DB] font-mono tracking-wider">STAGE GOVERNANCE PORTAL</span>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] text-[10px] font-mono text-[#63798B] dark:text-[#8EA4B8]">
            SECURE ROUTE: SCOPED APPROVER
          </span>
        </div>

        {/* Info Banner */}
        <div className="bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
            <div>
              <span className="text-[10px] font-mono font-medium text-[#E8A33B] block uppercase">Pending Action Request</span>
              <h2 className="text-lg font-bold text-[#142D43] dark:text-[#F0F6FA] mt-1">
                Authorize {step.category} Parameters
              </h2>
              <p className="text-xs text-[#63798B] dark:text-[#8EA4B8] mt-0.5">
                Baseline updates for <strong className="text-[#142D43] dark:text-[#F0F6FA]">{flag} {operator.name} ({operator.country})</strong>
              </p>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-[10px] text-[#63798B] dark:text-[#8EA4B8] font-mono block">REQUESTED AT</span>
              <span className="text-xs font-mono text-[#142D43] dark:text-[#F0F6FA] font-medium">{step.notified_at.replace('T', ' ').slice(0, 16)}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs pt-1">
            <div className="p-3.5 bg-[#EFF8FC]/50 dark:bg-[#172437] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A]">
              <div className="text-[10px] text-[#63798B] dark:text-[#8EA4B8] font-mono uppercase">Target Document</div>
              <div className="font-semibold text-[#142D43] dark:text-[#F0F6FA] mt-0.5">{document.title}</div>
            </div>
            <div className="p-3.5 bg-[#EFF8FC]/50 dark:bg-[#172437] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A]">
              <div className="text-[10px] text-[#63798B] dark:text-[#8EA4B8] font-mono uppercase">Approver Persona</div>
              <div className="font-semibold text-[#1769AA] dark:text-[#A7D8F0] mt-0.5">{step.role_title}</div>
            </div>
            <div className="p-3.5 bg-[#EFF8FC]/50 dark:bg-[#172437] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A]">
              <div className="text-[10px] text-[#63798B] dark:text-[#8EA4B8] font-mono uppercase">Review Priority</div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#E8A33B]/10 text-[#E8A33B] border border-[#E8A33B]/30 inline-block mt-1">
                Critical Check
              </span>
            </div>
          </div>
        </div>

        {/* DECISION SUMMARY (If Already Completed) */}
        {isDecided && (
          <div className={`p-6 border rounded-xl flex items-start space-x-4 shadow-sm ${
            step.status === 'approved' 
              ? 'bg-[#20A779]/10 border-[#20A779]/30 text-[#20A779]' 
              : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/40 text-[#D9535D]'
          }`}>
            {step.status === 'approved' ? (
              <CheckCircle2 className="w-7 h-7 shrink-0 text-[#20A779]" />
            ) : (
              <AlertTriangle className="w-7 h-7 shrink-0 text-[#D9535D]" />
            )}
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#142D43] dark:text-[#F0F6FA]">This Request has been Decided</h3>
              <p className="text-xs leading-relaxed opacity-95">
                You successfully <strong className="uppercase">{step.status}</strong> this stage on <span className="font-mono">{step.decided_at.slice(0, 16).replace('T', ' ')}</span>. No further changes can be submitted via this token link.
              </p>
              {step.comment && (
                <div className="mt-3 p-3 bg-[#EFF8FC]/60 dark:bg-[#0B131E] rounded-xl text-xs font-mono text-[#4A657A] dark:text-[#8EA4B8] border border-[#DCEAF2] dark:border-[#1F334A]">
                  <span className="font-semibold block uppercase text-[9px]">Decision Signature Log:</span>
                  {step.comment}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Scoped Parameters Table */}
        <div className="bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-[#DCEAF2] dark:border-[#1F334A] pb-3">
            <ShieldCheck className="w-4 h-4 text-[#1769AA] dark:text-[#43C6DB]" />
            <h3 className="text-sm font-bold text-[#142D43] dark:text-[#F0F6FA] uppercase tracking-wider">Scoped Parameters review ({step.category})</h3>
          </div>

          {diffItems.length === 0 ? (
            <div className="text-center py-6 text-xs text-[#63798B] dark:text-[#8EA4B8]">
              No parameter differences found matching the {step.category} domain.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-[#DCEAF2] dark:border-[#1F334A] text-[10px] text-[#63798B] dark:text-[#8EA4B8] uppercase tracking-wider font-mono">
                    <th className="py-2.5 font-medium">Parameter Field</th>
                    <th className="py-2.5 font-medium">Original Baseline</th>
                    <th className="py-2.5 font-medium">Restructured Update</th>
                    <th className="py-2.5 text-right font-medium">Severity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCEAF2] dark:divide-[#1F334A]/60">
                  {diffItems.map((item: any) => (
                    <tr key={item.id} className="hover:bg-[#EFF8FC]/50 dark:hover:bg-[#172437]/30 transition-colors">
                      <td className="py-3 font-mono font-medium text-[#142D43] dark:text-[#F0F6FA]">{item.field_path}</td>
                      <td className="py-3 text-rose-600 dark:text-rose-400 font-mono line-through">{item.old_value || '—'}</td>
                      <td className="py-3 text-emerald-600 dark:text-emerald-400 font-mono font-medium">{item.new_value || '—'}</td>
                      <td className="py-3 text-right">
                        <span className={`px-2 py-0.5 rounded font-medium uppercase text-[9px] ${
                          item.severity === 'critical' ? 'bg-rose-500/10 text-[#D9535D] border border-rose-500/20' : 'bg-[#1769AA]/10 text-[#1769AA] dark:text-[#A7D8F0] border border-[#1769AA]/20'
                        }`}>
                          {item.severity}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Emailed Alert Preview */}
        <div className="bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-[#DCEAF2] dark:border-[#1F334A] pb-3">
            <Mail className="w-4 h-4 text-[#1769AA] dark:text-[#43C6DB]" />
            <h3 className="text-sm font-bold text-[#142D43] dark:text-[#F0F6FA] uppercase tracking-wider">Email Notification Alert Payload</h3>
          </div>
          <div className="p-4 bg-[#EFF8FC]/50 dark:bg-[#0B131E] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A] text-xs space-y-2 max-h-60 overflow-y-auto text-[#4A657A] dark:text-[#8EA4B8] scrollbar-thin">
            <div className="border-b border-[#DCEAF2] dark:border-[#1F334A] pb-2 text-[10px] text-[#63798B] dark:text-[#8EA4B8] font-mono uppercase space-y-1">
              <div><strong className="font-semibold text-[#142D43] dark:text-[#F0F6FA]">Recipient:</strong> {step.approver_email}</div>
              <div><strong className="font-semibold text-[#142D43] dark:text-[#F0F6FA]">Subject:</strong> Action Required: Baseline Stage Governance Review</div>
            </div>
            <div className="pt-2 font-sans space-y-3 leading-relaxed text-xs">
              <p>Hello {step.approver_name || step.role_title},</p>
              <p>
                A new roaming document ingestion baselining action is pending your review. 
                Below are the details of the parameters isolation matching your domain authority checklist:
              </p>
              <ul className="list-disc pl-5 space-y-1 font-mono text-[11px] text-[#1769AA] dark:text-[#43C6DB]">
                <li>Operator Name: {operator.name}</li>
                <li>MCC/MNC: {operator.network_code}</li>
                <li>Document Class: {document.doc_type}</li>
                <li>Verification Token: {step.token.slice(0, 8)}...</li>
              </ul>
              <p>Please authorize or reject these changes using the secure decision controls below.</p>
            </div>
          </div>
        </div>

        {/* DECISION SIGN-OFF PANEL */}
        {!isDecided && (
          <div className="bg-white dark:bg-[#111C2B] border border-[#1769AA] rounded-xl p-6 shadow-sm space-y-5">
            <div className="flex items-center space-x-2 border-b border-[#DCEAF2] dark:border-[#1F334A] pb-3">
              <ShieldCheck className="w-5 h-5 text-[#1769AA] dark:text-[#43C6DB]" />
              <h3 className="text-sm font-bold text-[#142D43] dark:text-[#F0F6FA] uppercase tracking-wider">Cryptographic Signature Attestation</h3>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-[#4A657A] dark:text-[#8EA4B8] block">
                  Add Decision Comments / Audit Log Details
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Enter comments about this parameter sign-off..."
                  className="w-full p-3 bg-[#EFF8FC]/50 dark:bg-[#0B131E] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl text-xs text-[#142D43] dark:text-[#F0F6FA] placeholder-[#8EA4B8] focus:outline-none focus:border-[#1769AA] transition-all min-h-[80px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-medium text-[#4A657A] dark:text-[#8EA4B8] block">
                    Type Full Name as Digital Signature
                  </label>
                  <input
                    type="text"
                    required
                    value={signatureName}
                    onChange={(e) => setSignatureName(e.target.value)}
                    placeholder="Approver Full Name"
                    className="w-full px-4 py-2.5 bg-[#EFF8FC]/50 dark:bg-[#0B131E] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl text-xs text-[#142D43] dark:text-[#F0F6FA] placeholder-[#8EA4B8] focus:outline-none focus:border-[#1769AA] transition-all font-mono"
                  />
                </div>

                <div className="flex items-center pt-5">
                  <label className="flex items-start space-x-2.5 cursor-pointer select-none text-xs text-[#63798B] dark:text-[#8EA4B8]">
                    <input
                      type="checkbox"
                      checked={confirmed}
                      onChange={(e) => setConfirmed(e.target.checked)}
                      className="mt-0.5 rounded border-[#DCEAF2] dark:border-[#1F334A] text-[#1769AA] focus:ring-[#1769AA]"
                    />
                    <span>
                      I attest that I have reviewed the parameter differences isolated above and hereby commit my signature.
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DCEAF2] dark:border-[#1F334A] flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => handleSubmit('approve')}
                disabled={submitting}
                className="flex-1 py-2.5 bg-[#20A779] hover:bg-[#1a8863] text-white font-semibold rounded-xl text-xs shadow-sm transition-all flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Grant Stage Approval</span>
              </button>

              <button
                onClick={() => handleSubmit('reject')}
                disabled={submitting}
                className="flex-1 py-2.5 bg-[#D9535D] hover:bg-[#bf434c] text-white font-semibold rounded-xl text-xs shadow-sm transition-all flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50"
              >
                <XCircle className="w-4 h-4" />
                <span>Reject & Rollback Stage</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

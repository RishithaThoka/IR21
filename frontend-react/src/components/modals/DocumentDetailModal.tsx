import React, { useState, useEffect } from 'react';
import { X, FileCode, CheckCircle2, AlertTriangle, ShieldCheck, Download, Code, Layers } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { StatusBadge } from '../common/StatusBadge';

interface DocumentDetailModalProps {
  docId: string | null;
  onClose: () => void;
}

export const DocumentDetailModal: React.FC<DocumentDetailModalProps> = ({ docId, onClose }) => {
  const { documents, deltas, setSelectedNodeId } = useStore();
  const [activeTab, setActiveTab] = useState<'parsed' | 'xml' | 'deltas' | 'workflow'>('parsed');
  const [workflow, setWorkflow] = useState<any>(null);
  const [loadingWf, setLoadingWf] = useState(false);

  useEffect(() => {
    if (activeTab === 'workflow' && docId) {
      setLoadingWf(true);
      // @ts-ignore
      const API_BASE = import.meta.env.VITE_API_URL || '';
      fetch(`${API_BASE}/api/workflow/${docId}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('admin_token')}` }
      })
        .then(res => res.json())
        .then(data => {
          setWorkflow(data);
          setLoadingWf(false);
        })
        .catch(() => setLoadingWf(false));
    }
  }, [activeTab, docId]);

  if (!docId) return null;

  const doc = documents.find((d) => String(d.id) === String(docId));
  if (!doc) return null;

  const docDeltas = deltas.filter((d) => d.docId === docId || d.operator === doc.operatorName);

  // Construct workflow steps dynamically
  const workflowSteps: any[] = [];
  if (workflow) {
    if (workflow.subStages) {
      workflow.subStages.forEach((s: any) => {
        let nodeId = 'node-mail';
        if (s.id === 'comparison') nodeId = 'node-master';
        else if (s.id === 'diff') nodeId = 'node-diff';
        else if (s.id === 'risk') nodeId = 'node-approval';
        workflowSteps.push({
          id: nodeId,
          title: s.title,
          status: s.status
        });
      });
    }
    if (workflow.approvalChain) {
      workflow.approvalChain.forEach((s: any) => {
        workflowSteps.push({
          id: 'node-approval',
          title: `${s.category} (${s.role_title})`,
          status: s.status
        });
      });
    }
    const deployStages = [
      { key: 'staging', title: 'Staging Queue', id: 'node-impl' },
      { key: 'production', title: 'Production Core Switch', id: 'node-impl' },
      { key: 'reconciliation', title: 'SLA Reconciliation', id: 'node-impl' }
    ];
    deployStages.forEach(s => {
      const log = workflow.deployment_logs?.find((l: any) => l.stage === s.key);
      workflowSteps.push({
        id: s.id,
        title: s.title,
        status: log ? log.status : 'pending'
      });
    });
  }

  return (
    <div className="fixed inset-0 bg-[#0B131E]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        {/* Top Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#DCEAF2] dark:border-[#1F334A] shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] border border-[#A7D8F0]/40 flex items-center justify-center font-mono font-bold text-xs">
              XML
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-sm font-bold text-[#142D43] dark:text-[#F0F6FA]">{doc.id}</h3>
                <StatusBadge status={doc.status} size="sm" />
              </div>
              <p className="text-xs text-[#63798B] dark:text-[#8EA4B8] font-normal">{doc.title}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#63798B] hover:text-[#142D43] dark:text-[#8EA4B8] dark:hover:text-[#F0F6FA] p-1.5 rounded-lg hover:bg-[#EFF8FC] dark:hover:bg-[#172437] transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#DCEAF2] dark:border-[#1F334A] bg-[#F8FAFC] dark:bg-[#0B131E]/60 px-4 pt-2 shrink-0 space-x-2">
          <button
            onClick={() => setActiveTab('parsed')}
            className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors flex items-center space-x-1.5 ${
              activeTab === 'parsed'
                ? 'border-[#1769AA] text-[#1769AA] dark:text-[#A7D8F0] font-semibold'
                : 'border-transparent text-[#63798B] dark:text-[#8EA4B8] hover:text-[#142D43] dark:hover:text-[#F0F6FA]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Parsed Parameters</span>
          </button>

          <button
            onClick={() => setActiveTab('deltas')}
            className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors flex items-center space-x-1.5 ${
              activeTab === 'deltas'
                ? 'border-[#1769AA] text-[#1769AA] dark:text-[#A7D8F0] font-semibold'
                : 'border-transparent text-[#63798B] dark:text-[#8EA4B8] hover:text-[#142D43] dark:hover:text-[#F0F6FA]'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Deltas ({docDeltas.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('workflow')}
            className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors flex items-center space-x-1.5 ${
              activeTab === 'workflow'
                ? 'border-[#1769AA] text-[#1769AA] dark:text-[#A7D8F0] font-semibold'
                : 'border-transparent text-[#63798B] dark:text-[#8EA4B8] hover:text-[#142D43] dark:hover:text-[#F0F6FA]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Workflow Pipeline</span>
          </button>

          <button
            onClick={() => setActiveTab('xml')}
            className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors flex items-center space-x-1.5 ${
              activeTab === 'xml'
                ? 'border-[#1769AA] text-[#1769AA] dark:text-[#A7D8F0] font-semibold'
                : 'border-transparent text-[#63798B] dark:text-[#8EA4B8] hover:text-[#142D43] dark:hover:text-[#F0F6FA]'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Raw GSMA IR.21 XML</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4 text-xs">
          {activeTab === 'parsed' && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-[#EFF8FC]/50 dark:bg-[#0B131E] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A]">
                  <div className="text-[10px] text-[#63798B] dark:text-[#8EA4B8] font-mono uppercase tracking-wider">OPERATOR</div>
                  <div className="font-semibold text-[#142D43] dark:text-[#F0F6FA] mt-0.5">{doc.operatorName}</div>
                </div>
                <div className="p-3 bg-[#EFF8FC]/50 dark:bg-[#0B131E] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A]">
                  <div className="text-[10px] text-[#63798B] dark:text-[#8EA4B8] font-mono uppercase tracking-wider">MCC / MNC</div>
                  <div className="font-semibold text-[#1769AA] dark:text-[#43C6DB] mt-0.5">{doc.mccMnc}</div>
                </div>
                <div className="p-3 bg-[#EFF8FC]/50 dark:bg-[#0B131E] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A]">
                  <div className="text-[10px] text-[#63798B] dark:text-[#8EA4B8] font-mono uppercase tracking-wider">RISK RATING</div>
                  <div className="font-semibold text-[#E8A33B] mt-0.5">{doc.riskScore}</div>
                </div>
              </div>

              <div className="p-3 bg-[#EFF8FC]/50 dark:bg-[#0B131E] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A] space-y-2">
                <div className="text-xs font-bold text-[#142D43] dark:text-[#F0F6FA]">GSMA IR.21 Ingestion Attributes</div>
                <div className="grid grid-cols-2 gap-2 text-[#4A657A] dark:text-[#A0B3C6]">
                  <div><span className="text-[#63798B] dark:text-[#8EA4B8]">Submitted By:</span> {doc.submittedBy}</div>
                  <div><span className="text-[#63798B] dark:text-[#8EA4B8]">Ingested Date:</span> {doc.receivedAt}</div>
                  <div><span className="text-[#63798B] dark:text-[#8EA4B8]">Document Type:</span> {doc.docType}</div>
                  <div><span className="text-[#63798B] dark:text-[#8EA4B8]">File Size:</span> {doc.fileSize}</div>
                </div>
              </div>

              <div className="p-3 bg-[#EFF8FC]/50 dark:bg-[#0B131E] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A]">
                <div className="text-xs font-bold text-[#142D43] dark:text-[#F0F6FA] mb-2">Network Routing Highlights</div>
                <div className="font-mono text-[11px] text-[#4A657A] dark:text-[#A0B3C6] space-y-1">
                  <div>Primary GT Prefix: <span className="text-[#1769AA] dark:text-[#43C6DB]">447782000000 / 447782000199</span></div>
                  <div>IMS APN: <span className="text-[#20A779]">ims.mnc015.mcc234.gprs</span></div>
                  <div>SEPP FQDN: <span className="text-[#1769AA] dark:text-[#A7D8F0]">sepp01.vodafone.co.uk</span></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'deltas' && (
            <div className="space-y-3">
              {docDeltas.length === 0 ? (
                <div className="p-6 text-center text-[#63798B] dark:text-[#8EA4B8]">No delta anomalies detected in this document.</div>
              ) : (
                docDeltas.map((delta) => (
                  <div key={delta.id} className="p-3 bg-[#EFF8FC]/50 dark:bg-[#0B131E] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#142D43] dark:text-[#F0F6FA]">{delta.parameterName}</span>
                      <span className="px-2 py-0.5 text-[10px] rounded-full bg-rose-500/10 text-[#D9535D] font-medium border border-rose-500/20">
                        {delta.impactLevel} Impact
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                      <div className="p-2 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 rounded-lg text-rose-700 dark:text-rose-300">
                        <span className="text-[10px] text-rose-500 block font-sans font-medium">OLD BASELINE:</span>
                        {delta.oldValue}
                      </div>
                      <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 rounded-lg text-emerald-700 dark:text-emerald-300">
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block font-sans font-medium">NEW INCOMING:</span>
                        {delta.newValue}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'workflow' && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-[#142D43] dark:text-[#F0F6FA] uppercase tracking-wider">End-to-End Baselining Lifecycle Progress</h4>
              
              {loadingWf ? (
                <div className="text-center py-6 text-[#63798B] dark:text-[#8EA4B8]">Loading workflow state...</div>
              ) : !workflow ? (
                <div className="text-center py-6 text-[#63798B] dark:text-[#8EA4B8]">No active workflow records.</div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center space-x-2 overflow-x-auto py-2 scrollbar-thin">
                    {workflowSteps.map((step, idx) => {
                      const isCompleted = step.status === 'completed' || step.status === 'approved';
                      const isWaiting = step.status === 'pending' || step.status === 'waiting';
                      const isRejected = step.status === 'rejected';

                      let badgeBg = 'bg-[#EFF8FC] dark:bg-[#172437] text-[#63798B] dark:text-[#8EA4B8] border-[#DCEAF2] dark:border-[#1F334A]';
                      if (isCompleted) {
                        badgeBg = 'bg-[#20A779]/10 text-[#20A779] border-[#20A779]/30';
                      } else if (isWaiting) {
                        badgeBg = 'bg-[#E8A33B]/10 text-[#E8A33B] border-[#E8A33B]/30';
                      } else if (isRejected) {
                        badgeBg = 'bg-[#D9535D]/10 text-[#D9535D] border-[#D9535D]/30';
                      }

                      return (
                        <React.Fragment key={idx}>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedNodeId(step.id);
                            }}
                            className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap ${badgeBg}`}
                            title={`Click to view details for ${step.title}`}
                          >
                            <span>{step.title}</span>
                          </button>
                          {idx < workflowSteps.length - 1 && (
                            <span className="text-[#DCEAF2] dark:text-[#1F334A] font-bold font-mono">➔</span>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>

                  <div className="p-3 bg-[#EFF8FC]/50 dark:bg-[#0B131E] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A] space-y-2">
                    <div className="text-xs font-bold text-[#142D43] dark:text-[#F0F6FA]">Active Workflow Signatures Ledger</div>
                    <div className="space-y-1.5 font-mono text-[11px] text-[#4A657A] dark:text-[#8EA4B8]">
                      {!workflow.signatures || workflow.signatures.length === 0 ? (
                        <div className="text-[#63798B] dark:text-[#8EA4B8]">No cryptographic signatures recorded yet.</div>
                      ) : (
                        workflow.signatures.map((sig: any, sidx: number) => (
                          <div key={sidx} className="flex justify-between border-b border-[#DCEAF2] dark:border-[#1F334A] pb-1">
                            <span>Role: <strong className="text-[#142D43] dark:text-[#F0F6FA] font-medium">{sig.role_title}</strong></span>
                            <span>Signed: <strong className="text-[#142D43] dark:text-[#F0F6FA] font-medium">{sig.signer}</strong> ({sig.decided_at.slice(0, 16).replace('T', ' ')})</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'xml' && (
            <div className="bg-[#0B131E] p-4 rounded-xl border border-[#1F334A] text-[11px] font-mono text-[#43C6DB] leading-relaxed overflow-x-auto">
              <pre>{doc.rawXml || `<?xml version="1.0" encoding="UTF-8"?>\n<GSMA_IR21_Document version="${doc.version}">\n  <Operator name="${doc.operatorName}">\n    <MCC>${doc.mccMnc.split('/')[0]}</MCC>\n    <MNC>${doc.mccMnc.split('/')[1]}</MNC>\n  </Operator>\n</GSMA_IR21_Document>`}</pre>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#DCEAF2] dark:border-[#1F334A] shrink-0 flex items-center justify-between">
          <button
            onClick={() => {
              const element = document.createElement('a');
              const file = new Blob([doc.rawXml || 'IR.21 GSMA payload'], { type: 'text/plain' });
              element.href = URL.createObjectURL(file);
              element.download = `${doc.id}_${doc.operatorName}.xml`;
              document.body.appendChild(element);
              element.click();
            }}
            className="px-3.5 py-2 bg-[#EFF8FC] dark:bg-[#172437] hover:bg-[#E4F2F9] dark:hover:bg-[#1F334A] text-[#142D43] dark:text-[#F0F6FA] border border-[#DCEAF2] dark:border-[#1F334A] text-xs font-medium rounded-xl transition-colors flex items-center space-x-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Source File</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#1769AA] hover:bg-[#13568c] text-white text-xs font-semibold rounded-xl shadow-sm transition-colors"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
};

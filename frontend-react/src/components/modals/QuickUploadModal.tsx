import React, { useState, useRef } from 'react';
import { Upload, X, FileCode, CheckCircle2, AlertCircle, FileUp } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { DocumentType } from '../../types';

export const QuickUploadModal: React.FC = () => {
  const { quickUploadOpen, setQuickUploadOpen, uploadDocument } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [docTitle, setDocTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!quickUploadOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setDocTitle(file.name.replace(/\.[^/.]+$/, "") + ' Upload');
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      setDocTitle(file.name.replace(/\.[^/.]+$/, "") + ' Upload');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || isSubmitting) {
      if (!selectedFile) alert('Please select a file first.');
      return;
    }
    setIsSubmitting(true);
    uploadDocument(selectedFile, docTitle)
      .then(() => {
        setQuickUploadOpen(false);
        setSelectedFile(null);
        setDocTitle('');
        setIsSubmitting(false);
      })
      .catch((err) => {
        alert(err.message || 'Ingestion failed');
        setIsSubmitting(false);
      });
  };

  return (
    <div className="fixed inset-0 bg-[#0B131E]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white border border-[#DCEAF2] dark:bg-[#111C2B] dark:border-[#1F334A] rounded-2xl max-w-lg w-full p-6 shadow-2xl relative z-50 animate-in fade-in duration-200">
        <div className="flex items-center justify-between pb-3 border-b border-[#DCEAF2] dark:border-[#1F334A]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] border border-[#A7D8F0] dark:border-[#1F334A] flex items-center justify-center">
              <Upload className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#142D43] dark:text-[#F0F6FA]">Manual Ingest / IR.21 XML Upload</h3>
              <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8]">Process GSMA roaming data into Difference Checker</p>
            </div>
          </div>
          <button
            onClick={() => setQuickUploadOpen(false)}
            className="text-[#63798B] hover:text-[#142D43] dark:hover:text-[#F0F6FA] p-1.5 rounded-lg hover:bg-[#EFF8FC] dark:hover:bg-[#172437] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 my-4">
          <div>
            <label className="block text-xs font-medium text-[#142D43] dark:text-[#F0F6FA] mb-1">Document Title (Optional)</label>
            <input
              type="text"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              placeholder="e.g. Inbound IR.21 XML Baseline"
              className="w-full px-3 py-2 bg-[#EFF8FC] dark:bg-[#172437] border border-[#DCEAF2] dark:border-[#1F334A] rounded-lg text-xs text-[#142D43] dark:text-[#F0F6FA] placeholder-[#63798B] focus:border-[#1769AA] focus:outline-none"
            />
          </div>

          {/* REAL FILE PICKER & DRAG & DROP AREA */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".xml,.json,.zip,.txt"
            className="hidden"
          />

          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="border-2 border-dashed border-[#DCEAF2] dark:border-[#1F334A] hover:border-[#398FC2] rounded-xl p-6 text-center bg-[#EFF8FC]/40 dark:bg-[#172437]/30 transition-all cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center mx-auto mb-2 group-hover:scale-105 transition-transform">
              <FileUp className="w-5 h-5" />
            </div>

            {selectedFile ? (
              <div>
                <p className="text-xs font-semibold text-[#20A779] flex items-center justify-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  <span>Selected: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)</span>
                </p>
                <p className="text-[11px] text-[#63798B] mt-1">Click to choose a different file</p>
              </div>
            ) : (
              <div>
                <p className="text-xs font-medium text-[#142D43] dark:text-[#F0F6FA]">Click to choose file or drag & drop here</p>
                <p className="text-[11px] text-[#63798B] mt-1">Supports GSMA Table 14.2, XML, Zip packages up to 50MB</p>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#DCEAF2] dark:border-[#1F334A] flex justify-end space-x-2.5">
            <button
              type="button"
              onClick={() => setQuickUploadOpen(false)}
              className="px-3.5 py-1.5 text-xs font-medium text-[#142D43] dark:text-[#F0F6FA] hover:bg-[#EFF8FC] bg-white dark:bg-[#172437] border border-[#DCEAF2] dark:border-[#1F334A] rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-4 py-2 text-white text-xs font-medium rounded-lg shadow-sm transition-all flex items-center space-x-1.5 ${isSubmitting ? 'bg-[#1769AA]/50 cursor-not-allowed shadow-none' : 'bg-[#1769AA] hover:bg-[#13568c]'}`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Processing...' : 'Ingest & Check Differences'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

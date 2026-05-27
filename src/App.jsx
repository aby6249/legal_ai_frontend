import React, { useState, useRef } from 'react';
import axios from 'axios';
import CompareResults from './components/CompareResults';
import RiskResults from './components/RiskResults';
import { 
  FileText, 
  UploadCloud, 
  RefreshCw, 
  Scale, 
  Sparkles, 
  XCircle
} from 'lucide-react';

export default function App() {
  // Required React State Variables
  const [oldFile, setOldFile] = useState(null);
  const [newFile, setNewFile] = useState(null);
  const [compareResults, setCompareResults] = useState([]);
  const [riskResults, setRiskResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Tab views
  const [activeTab, setActiveTab] = useState('compare'); // 'compare' | 'risk'

  // Refs for custom click file triggers
  const fileOriginalRef = useRef(null);
  const fileModifiedRef = useRef(null);

  // Drag states
  const [dragOrig, setDragOrig] = useState(false);
  const [dragMod, setDragMod] = useState(false);

  // Handlers for File Selection
  const handleFileChange = (e, target) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (target === 'orig') {
        setOldFile(file);
        setCompareResults([]);
      }
      if (target === 'mod') {
        setNewFile(file);
        setCompareResults([]);
        setRiskResults([]);
      }
      setError("");
    }
  };

  const handleDragOver = (e, target) => {
    e.preventDefault();
    if (target === 'orig') setDragOrig(true);
    if (target === 'mod') setDragMod(true);
  };

  const handleDragLeave = (target) => {
    if (target === 'orig') setDragOrig(false);
    if (target === 'mod') setDragMod(false);
  };

  const handleDrop = (e, target) => {
    e.preventDefault();
    if (target === 'orig') setDragOrig(false);
    if (target === 'mod') setDragMod(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (target === 'orig') {
        setOldFile(file);
        setCompareResults([]);
      }
      if (target === 'mod') {
        setNewFile(file);
        setCompareResults([]);
        setRiskResults([]);
      }
      setError("");
    }
  };

  const clearFile = (e, target) => {
    e.stopPropagation();
    if (target === 'orig') {
      setOldFile(null);
      setCompareResults([]);
    }
    if (target === 'mod') {
      setNewFile(null);
      setCompareResults([]);
      setRiskResults([]);
    }
  };

  // Perform Contract Comparison API
  const handleCompare = async () => {
    if (!oldFile || !newFile) {
      setError("Please upload both the Original Contract and the Updated Contract before comparing.");
      return;
    }

    setLoading(true);
    setError("");
    setActiveTab('compare');

    const formData = new FormData();
    formData.append("old_file", oldFile);
    formData.append("new_file", newFile);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/compare",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setCompareResults(response.data.results);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Backend connection failed");
    } finally {
      setLoading(false);
    }
  };

  // Perform Risk Analysis API
  const handleRiskAnalysis = async () => {
    const fileToScan = newFile || oldFile;
    if (!fileToScan) {
      setError("Please upload a contract file to run Risk Analysis.");
      return;
    }

    setLoading(true);
    setError("");
    setActiveTab('risk');

    const formData = new FormData();
    formData.append("file", fileToScan);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/risk-analysis",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setRiskResults(response.data.risk_analysis);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Backend connection failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen py-10 px-4 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top Header */}
        <div className="pb-6 border-b border-slate-900 text-left">
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Legal AI Contract Comparator
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Compare legal documents and analyze contract risk
          </p>
        </div>

        {/* SECTION 1 — FILE UPLOAD */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* LEFT: Upload Original Contract */}
          <div 
            onClick={() => !loading && fileOriginalRef.current.click()}
            onDragOver={(e) => !loading && handleDragOver(e, 'orig')}
            onDragLeave={() => !loading && handleDragLeave('orig')}
            onDrop={(e) => !loading && handleDrop(e, 'orig')}
            className={`border border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all duration-200 min-h-[170px]
              ${loading ? 'cursor-not-allowed border-slate-900' : 'cursor-pointer border-slate-800 hover:border-slate-700 bg-slate-900/30 hover:bg-slate-900/40'}
              ${dragOrig ? 'border-indigo-500 bg-indigo-500/5' : ''}`}
          >
            <input 
              type="file"
              ref={fileOriginalRef}
              onChange={(e) => handleFileChange(e, 'orig')}
              accept=".pdf,.docx,.txt"
              className="hidden"
              disabled={loading}
            />
            {oldFile ? (
              <div className="space-y-2">
                <FileText className="w-8 h-8 text-indigo-400 mx-auto" />
                <div>
                  <p className="text-xs font-bold text-white max-w-[250px] truncate mx-auto">{oldFile.name}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{(oldFile.size / 1024).toFixed(1)} KB</p>
                </div>
                {!loading && (
                  <button 
                    onClick={(e) => clearFile(e, 'orig')}
                    className="px-2.5 py-1 rounded bg-slate-800 text-[10px] text-slate-400 hover:bg-slate-700 hover:text-white transition-colors"
                  >
                    Clear File
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <UploadCloud className="w-8 h-8 text-slate-500 mx-auto" />
                <h3 className="text-xs font-bold text-slate-300">Upload Original Contract</h3>
                <p className="text-[10px] text-slate-500 max-w-[190px] mx-auto">
                  Accepts PDF or DOCX
                </p>
              </div>
            )}
          </div>

          {/* RIGHT: Upload Updated Contract */}
          <div 
            onClick={() => !loading && fileModifiedRef.current.click()}
            onDragOver={(e) => !loading && handleDragOver(e, 'mod')}
            onDragLeave={() => !loading && handleDragLeave('mod')}
            onDrop={(e) => !loading && handleDrop(e, 'mod')}
            className={`border border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all duration-200 min-h-[170px]
              ${loading ? 'cursor-not-allowed border-slate-900' : 'cursor-pointer border-slate-800 hover:border-slate-700 bg-slate-900/30 hover:bg-slate-900/40'}
              ${dragMod ? 'border-indigo-500 bg-indigo-500/5' : ''}`}
          >
            <input 
              type="file"
              ref={fileModifiedRef}
              onChange={(e) => handleFileChange(e, 'mod')}
              accept=".pdf,.docx,.txt"
              className="hidden"
              disabled={loading}
            />
            {newFile ? (
              <div className="space-y-2">
                <FileText className="w-8 h-8 text-indigo-400 mx-auto" />
                <div>
                  <p className="text-xs font-bold text-white max-w-[250px] truncate mx-auto">{newFile.name}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{(newFile.size / 1024).toFixed(1)} KB</p>
                </div>
                {!loading && (
                  <button 
                    onClick={(e) => clearFile(e, 'mod')}
                    className="px-2.5 py-1 rounded bg-slate-800 text-[10px] text-slate-400 hover:bg-slate-700 hover:text-white transition-colors"
                  >
                    Clear File
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <UploadCloud className="w-8 h-8 text-slate-500 mx-auto" />
                <h3 className="text-xs font-bold text-slate-300">Upload Updated Contract</h3>
                <p className="text-[10px] text-slate-500 max-w-[190px] mx-auto">
                  Accepts PDF or DOCX
                </p>
              </div>
            )}
          </div>

        </div>

        {/* API Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-end">
          <button 
            onClick={handleCompare}
            disabled={loading || !oldFile || !newFile}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 border border-slate-800 select-none
              ${loading || !oldFile || !newFile
                ? 'bg-slate-900/55 text-slate-650 cursor-not-allowed border-transparent'
                : 'bg-slate-900 hover:bg-slate-850 hover:border-slate-700 active:scale-98 text-slate-200 cursor-pointer'}`}
          >
            <Scale className="w-4 h-4" />
            {loading && activeTab === 'compare' ? 'Analyzing...' : 'Compare Contracts'}
          </button>

          <button 
            onClick={handleRiskAnalysis}
            disabled={loading || (!newFile && !oldFile)}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 select-none
              ${loading || (!newFile && !oldFile)
                ? 'bg-slate-900/55 text-slate-650 cursor-not-allowed'
                : 'bg-indigo-650 hover:bg-indigo-600 active:scale-98 text-white cursor-pointer'}`}
          >
            <Sparkles className="w-4 h-4 text-indigo-200" />
            {loading && activeTab === 'risk' ? 'Analyzing...' : 'Analyze Risk'}
          </button>
        </div>

        {/* ERROR BANNERS */}
        {error && (
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/40 text-left flex items-start gap-3 animate-fade-in">
            <XCircle className="w-5 h-5 text-rose-450 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="text-xs font-bold text-rose-300">Connection Error</span>
              <p className="text-[11px] leading-relaxed text-slate-400">{error}</p>
            </div>
          </div>
        )}

        {/* LOADING STATE COVER */}
        {loading ? (
          <div className="p-16 bg-slate-900/40 border border-slate-850 rounded-2xl flex flex-col items-center justify-center gap-3">
            <RefreshCw className="w-8 h-8 text-indigo-500 animate-spin" />
            <span className="text-xs text-indigo-400 font-semibold tracking-wider animate-pulse">Analyzing...</span>
          </div>
        ) : (
          /* RESULT SECTIONS (Render only if arrays are populated) */
          (compareResults.length > 0 || riskResults.length > 0) && (
            <div className="space-y-6">
              
              {/* Output Tab Selection */}
              <div className="flex bg-slate-900 p-1 border border-slate-850 rounded-xl max-w-sm">
                {compareResults.length > 0 && (
                  <button 
                    onClick={() => setActiveTab('compare')}
                    className={`flex-1 px-4 py-2 rounded-lg text-xs font-bold transition-colors
                      ${activeTab === 'compare' 
                        ? 'bg-slate-800 text-white' 
                        : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    Compare Output
                  </button>
                )}
                {riskResults.length > 0 && (
                  <button 
                    onClick={() => setActiveTab('risk')}
                    className={`flex-1 px-4 py-2 rounded-lg text-xs font-bold transition-colors
                      ${activeTab === 'risk' 
                        ? 'bg-slate-800 text-white' 
                        : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    Risk Analysis
                  </button>
                )}
              </div>

              {/* Display Comparison Diffs */}
              {activeTab === 'compare' && compareResults.length > 0 && (
                <CompareResults compareResults={compareResults} />
              )}

              {/* Display Risk Assessment Deck */}
              {activeTab === 'risk' && riskResults.length > 0 && (
                <RiskResults riskResults={riskResults} />
              )}

            </div>
          )
        )}

      </div>
    </div>
  );
}

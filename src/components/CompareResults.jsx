import React from 'react';
import { AlertTriangle, ShieldAlert } from 'lucide-react';

export default function CompareResults({ compareResults }) {
  if (!compareResults || compareResults.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center text-slate-500 text-sm">
        No comparison results returned from the backend API.
      </div>
    );
  }

  const getStatusBadge = (status = '') => {
    const s = status.toUpperCase();
    switch (s) {
      case 'ADDED':
        return (
          <span className="px-2 py-0.5 text-xs font-bold rounded bg-emerald-950/40 text-emerald-400 border border-emerald-500/25">
            ADDED
          </span>
        );
      case 'REMOVED':
        return (
          <span className="px-2 py-0.5 text-xs font-bold rounded bg-rose-950/40 text-rose-400 border border-rose-500/25">
            REMOVED
          </span>
        );
      case 'MODIFIED':
        return (
          <span className="px-2 py-0.5 text-xs font-bold rounded bg-amber-950/40 text-amber-400 border border-amber-500/25">
            MODIFIED
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 text-xs font-bold rounded bg-slate-800 text-slate-400 border border-slate-700/50">
            UNCHANGED
          </span>
        );
    }
  };

  const getRiskDeltaBadge = (delta = '') => {
    const d = delta.toUpperCase();
    if (d.includes('INCREASED')) {
      return (
        <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-rose-950/30 text-rose-400 border border-rose-900/40 flex items-center gap-1 shrink-0">
          <AlertTriangle className="w-3 h-3" /> Risk Increased
        </span>
      );
    }
    if (d.includes('DECREASED')) {
      return (
        <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-950/30 text-emerald-400 border border-emerald-900/40 flex items-center gap-1 shrink-0">
          <ShieldAlert className="w-3 h-3" /> Risk Decreased
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 text-[10px] font-medium rounded bg-slate-800/80 text-slate-400 border border-slate-700/60 shrink-0">
        Neutral
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="flex justify-between items-center bg-slate-900/60 px-5 py-3 border border-slate-850 rounded-xl">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Comparison Output</span>
        <span className="text-xs bg-slate-850 border border-slate-800 text-slate-350 px-3 py-1 rounded-lg font-mono">
          Total Changes: {compareResults.length}
        </span>
      </div>

      {/* Split view columns */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* LEFT: Original Clauses */}
        <div className="w-full lg:w-1/2 space-y-4">
          <div className="pb-2 border-b border-slate-800 flex justify-between items-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Original Clauses</span>
            <span className="text-[10px] bg-slate-900 text-slate-500 border border-slate-800 px-1.5 py-0.5 rounded uppercase font-semibold">Old Version</span>
          </div>

          {compareResults.map((result, index) => {
            const isRemoved = result.status?.toUpperCase() === 'REMOVED';
            const isAdded = result.status?.toUpperCase() === 'ADDED';
            
            return (
              <div 
                key={`orig-${index}`}
                className={`p-4 rounded-xl border text-left bg-slate-900/30
                  ${isRemoved ? 'border-rose-900/30 bg-rose-950/5' : 'border-slate-850'}`}
              >
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-5 h-5 rounded bg-slate-800 flex items-center justify-center text-[10px] font-mono font-bold text-slate-400">
                    {result.clause_number || (index + 1)}
                  </span>
                  <h3 className="text-sm font-bold text-slate-200">
                    Clause {result.clause_number || (index + 1)}
                  </h3>
                </div>

                <p className={`text-xs leading-relaxed font-normal whitespace-pre-wrap
                  ${isRemoved ? 'text-rose-350 line-through' : isAdded ? 'text-slate-600 italic' : 'text-slate-400'}`}>
                  {isAdded ? "Clause not present in original template" : (result.old_content || "No clause content available.")}
                </p>
              </div>
            );
          })}
        </div>

        {/* RIGHT: Modified Clauses */}
        <div className="w-full lg:w-1/2 space-y-4">
          <div className="pb-2 border-b border-slate-800 flex justify-between items-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Modified Clauses</span>
            <span className="text-[10px] bg-slate-900 text-slate-500 border border-slate-800 px-1.5 py-0.5 rounded uppercase font-semibold">New Version</span>
          </div>

          {compareResults.map((result, index) => {
            const isAdded = result.status?.toUpperCase() === 'ADDED';
            const isModified = result.status?.toUpperCase() === 'MODIFIED';
            const isRemoved = result.status?.toUpperCase() === 'REMOVED';
            
            return (
              <div 
                key={`mod-${index}`}
                className={`p-4 rounded-xl border text-left bg-slate-900/45
                  ${isAdded 
                    ? 'border-emerald-900/30 bg-emerald-950/5' 
                    : isModified 
                    ? 'border-amber-900/30 bg-amber-950/5' 
                    : 'border-slate-850 bg-slate-900/10'}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-slate-800 flex items-center justify-center text-[10px] font-mono font-bold text-slate-350">
                      {result.clause_number || (index + 1)}
                    </span>
                    <h3 className="text-sm font-bold text-white">
                      Clause {result.clause_number || (index + 1)}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {getStatusBadge(result.status)}
                    {getRiskDeltaBadge(result.risk_delta)}
                  </div>
                </div>

                <p className={`text-xs leading-relaxed font-normal whitespace-pre-wrap
                  ${isRemoved ? 'text-slate-650 italic' : isAdded ? 'text-emerald-350 animate-fade-in' : isModified ? 'text-amber-350' : 'text-slate-300'}`}>
                  {isRemoved ? "Clause was deleted in proposed version" : (result.new_content || "No clause content available.")}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

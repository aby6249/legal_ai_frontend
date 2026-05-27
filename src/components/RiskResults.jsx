import React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, CornerDownRight } from 'lucide-react';

export default function RiskResults({ riskResults }) {
  if (!riskResults || riskResults.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center text-slate-500 text-sm">
        No risk analysis results returned from the backend API.
      </div>
    );
  }

  const getRiskColors = (level = '') => {
    const l = level.toUpperCase();
    switch (l) {
      case 'HIGH':
        return {
          cardBorder: 'border-rose-900/60 bg-rose-950/5',
          badge: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
          icon: <AlertCircle className="w-4 h-4 text-rose-455 shrink-0" />
        };
      case 'MEDIUM':
        return {
          cardBorder: 'border-amber-900/60 bg-amber-950/5',
          badge: 'bg-amber-500/10 text-amber-455 border-amber-500/20',
          icon: <AlertTriangle className="w-4 h-4 text-amber-455 shrink-0" />
        };
      default: // LOW
        return {
          cardBorder: 'border-emerald-900/60 bg-emerald-950/5',
          badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-450 shrink-0" />
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview stats */}
      <div className="flex justify-between items-center bg-slate-900/60 px-5 py-3 border border-slate-850 rounded-xl">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Risk Analysis Output</span>
        <span className="text-xs bg-slate-850 border border-slate-800 text-slate-350 px-3 py-1 rounded-lg font-mono">
          Issues Found: {riskResults.length}
        </span>
      </div>

      {/* Grid deck */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {riskResults.map((risk, index) => {
          const styles = getRiskColors(risk.risk_level);
          return (
            <div 
              key={index}
              className={`p-5 rounded-xl border flex flex-col justify-between gap-4 transition-all duration-250 text-left bg-slate-900/35 hover:scale-[1.01] ${styles.cardBorder}`}
            >
              <div className="space-y-3.5">
                {/* Level badge and Title */}
                <div className="flex justify-between items-start gap-3">
                  <div className="flex items-center gap-2">
                    {styles.icon}
                    <h3 className="text-xs font-bold text-slate-400">
                      {risk.clause_number ? `Clause ${risk.clause_number}` : `Clause Assessment`}
                    </h3>
                  </div>
                  
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold border ${styles.badge}`}>
                    {risk.risk_level?.toUpperCase()}
                  </span>
                </div>

                {/* Main title */}
                <h4 className="text-sm font-bold text-white leading-tight">
                  {risk.title || `Risk Flag #${index + 1}`}
                </h4>

                {/* Score bar */}
                <div className="flex items-center gap-2 bg-slate-950/60 p-2 rounded-lg border border-slate-850/80">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Score:</span>
                  <div className="flex-1 bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        risk.risk_level?.toUpperCase() === 'HIGH' 
                          ? 'bg-rose-500' 
                          : risk.risk_level?.toUpperCase() === 'MEDIUM' 
                          ? 'bg-amber-500' 
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${Math.min((risk.risk_score / 10) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-350">{risk.risk_score}/10</span>
                </div>

                {/* AI Explanation */}
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">AI Explanation</span>
                  <p className="text-xs leading-relaxed text-slate-400 font-normal">
                    {risk.ai_explanation || "No AI explanation available."}
                  </p>
                </div>

                {/* Reason description box */}
                {risk.reason && (
                  <div className="p-2.5 rounded-lg bg-slate-950/40 border border-slate-850/80 flex flex-col gap-1 text-left">
                    <span className="text-[9px] font-bold uppercase text-indigo-400 tracking-wider flex items-center gap-1">
                      <CornerDownRight className="w-2.5 h-2.5" /> Severity Reason
                    </span>
                    <p className="text-[11px] leading-relaxed text-slate-350 font-normal">
                      {risk.reason}
                    </p>
                  </div>
                )}

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

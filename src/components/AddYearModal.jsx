import React, { useState } from "react";

const FIELD_GROUPS = [
  {
    groupLabel: "Net Fixed Assets",
    icon: "🏭",
    fields: [
      { id: "tangible_assets",   label: "Tangible Assets" },
      { id: "intangible_assets", label: "Intangible Assets" },
    ],
  },
  {
    groupLabel: "Capital Work In Progress",
    icon: "🏗️",
    fields: [
      { id: "capital_work_in_progress", label: "Capital Work In Progress" },
    ],
  },
  {
    groupLabel: "Other Non-current Assets",
    icon: "📦",
    fields: [
      { id: "non_current_investments", label: "Non Current Investments" },
      { id: "net_deferred_tax_assets", label: "Net Deferred Tax Assets" },
      { id: "long_term_loans",         label: "Long Term Loans and Advances" },
      { id: "other_non_current",       label: "Other Non Current Assets" },
    ],
  },
  {
    groupLabel: "Current Assets",
    icon: "💼",
    fields: [
      { id: "current_investments",  label: "Current Investments" },
      { id: "inventories",          label: "Inventories" },
      { id: "trade_receivables",    label: "Trade Receivables" },
      { id: "cash_bank",            label: "Cash And Bank Balances" },
      { id: "short_term_loans",     label: "Short Term Loans And Advances" },
      { id: "other_current_assets", label: "Other Current Assets" },
    ],
  },
];

const initValues = () => {
  const s = {};
  FIELD_GROUPS.forEach((g) => g.fields.forEach((f) => (s[f.id] = "")));
  return s;
};

const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const AddYearModal = ({ onClose, onSubmit }) => {
  const [values, setValues]   = useState(initValues);
  const [errors, setErrors]   = useState({});
  const [step, setStep]       = useState(0);

  const group  = FIELD_GROUPS[step];
  const isLast = step === FIELD_GROUPS.length - 1;

  const validate = () => {
    const errs = {};
    group.fields.forEach((f) => {
      const val = String(values[f.id]).replace(/,/g, "");
      if (values[f.id] === "") errs[f.id] = "This field is required";
      else if (isNaN(Number(val))) errs[f.id] = "Enter a valid number";
    });
    return errs;
  };

  const handleChange = (id, val) => {
    setValues((p) => ({ ...p, [id]: val }));
    if (errors[id]) setErrors((p) => ({ ...p, [id]: undefined }));
  };

  const handleNext = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStep((s) => s + 1);
  };

  const handleBack = () => setStep((s) => s - 1);

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const parsed = {};
    Object.keys(values).forEach((k) => {
      parsed[k] = parseFloat(String(values[k]).replace(/,/g, "")) || 0;
    });
    onSubmit(parsed);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease]"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-[slideUp_0.25s_cubic-bezier(0.34,1.56,0.64,1)]">

        {/* ── Header ─────────────────────────────────── */}
        <div className="bg-gradient-to-r from-brand-600 to-brand-500 px-6 py-5 flex items-start justify-between">
          <div>
            <h2 className="text-white font-bold text-lg leading-tight">Add Latest Year Financials</h2>
            <p className="text-brand-200 text-sm mt-0.5 font-medium">31 MAR 2025 · Assets Section</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors ml-4 shrink-0"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* ── Step indicator ──────────────────────────── */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 flex items-center gap-2">
          {FIELD_GROUPS.map((g, i) => (
            <React.Fragment key={i}>
              <div className={`flex items-center gap-1.5 text-[11.5px] font-medium transition-all
                ${i === step ? "text-brand-600" : i < step ? "text-emerald-600" : "text-slate-400"}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0
                  ${i === step ? "bg-brand-600 text-white" : i < step ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-400"}`}>
                  {i < step ? <CheckIcon /> : i + 1}
                </span>
                <span className="hidden sm:block whitespace-nowrap">{g.icon} {g.groupLabel}</span>
              </div>
              {i < FIELD_GROUPS.length - 1 && (
                <div className={`flex-1 h-px ${i < step ? "bg-emerald-300" : "bg-slate-200"}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* ── Form fields ─────────────────────────────── */}
        <div className="px-6 py-5 max-h-[52vh] overflow-y-auto scrollbar-thin">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
            {group.icon} {group.groupLabel}
          </p>
          <div className="grid grid-cols-2 gap-4">
            {group.fields.map((field) => (
              <div key={field.id} className="flex flex-col gap-1.5">
                <label className="text-[11.5px] font-medium text-slate-500">{field.label}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none">₹</span>
                  <input
                    type="text"
                    placeholder="0.00"
                    value={values[field.id]}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    className={`w-full pl-7 pr-3 py-2 rounded-lg border text-[13px] font-mono text-slate-800
                      bg-white transition-all outline-none
                      focus:ring-2 focus:ring-brand-400 focus:border-brand-400
                      ${errors[field.id]
                        ? "border-red-400 bg-red-50 focus:ring-red-300 focus:border-red-400"
                        : "border-slate-200 hover:border-slate-300"
                      }`}
                  />
                </div>
                {errors[field.id] && (
                  <span className="text-[11px] text-red-500 flex items-center gap-1">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                    </svg>
                    {errors[field.id]}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Footer ──────────────────────────────────── */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-700 text-sm font-medium transition-colors"
          >
            Cancel
          </button>
          <div className="flex gap-2">
            {step > 0 && (
              <button
                onClick={handleBack}
                className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors"
              >
                ← Back
              </button>
            )}
            {isLast ? (
              <button
                onClick={handleSubmit}
                className="px-5 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold flex items-center gap-2 transition-all shadow-md shadow-brand-500/25 hover:shadow-lg hover:shadow-brand-500/30 hover:-translate-y-px"
              >
                <CheckIcon />
                Add 2025 Column
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-5 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition-all shadow-md shadow-brand-500/25 hover:-translate-y-px"
              >
                Next →
              </button>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: scale(0.95) translateY(12px) } to { opacity: 1; transform: scale(1) translateY(0) } }
      `}</style>
    </div>
  );
};

export default AddYearModal;

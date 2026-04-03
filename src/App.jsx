import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import FinancialTable from "./components/FinancialTable";
import AddYearModal from "./components/AddYearModal";
import initialData from "./data/financialData";

// ─── Toast ────────────────────────────────────────────────────────────────────
const Toast = ({ message, type = "success" }) => (
  <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl text-sm font-medium
    animate-[slideUp_0.3s_cubic-bezier(0.34,1.56,0.64,1)]
    ${type === "success" ? "bg-slate-900 text-white" : "bg-red-600 text-white"}`}>
    {type === "success" && (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    )}
    {message}
    <style>{`@keyframes slideUp { from { opacity:0; transform:translateY(10px) scale(.95) } to { opacity:1; transform:translateY(0) scale(1) } }`}</style>
  </div>
);

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  // ── State with localStorage persistence ──────────────────────────────────
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem("fino_data");
      return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(initialData));
    } catch { return JSON.parse(JSON.stringify(initialData)); }
  });

  const [years, setYears] = useState(() => {
    try {
      const saved = localStorage.getItem("fino_years");
      return saved ? JSON.parse(saved) : [...initialData.years];
    } catch { return [...initialData.years]; }
  });

  const [showModal, setShowModal] = useState(false);
  const [toast,     setToast]     = useState(null);

  // Persist to localStorage whenever data/years change
  useEffect(() => {
    localStorage.setItem("fino_data",  JSON.stringify(data));
    localStorage.setItem("fino_years", JSON.stringify(years));
  }, [data, years]);

  // ── Toast helper ─────────────────────────────────────────────────────────
  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ── Reset (optional utility) ─────────────────────────────────────────────
  const handleReset = () => {
    localStorage.clear();
    setData(JSON.parse(JSON.stringify(initialData)));
    setYears([...initialData.years]);
    showToast("Data reset to original");
  };

  // ── Add 2025 year ─────────────────────────────────────────────────────────
  const handleAddYear = (newValues) => {
    const newYear = "31 MAR 2025";
    if (years.includes(newYear)) { showToast("Year 2025 is already added", "error"); return; }

    setYears((prev) => [...prev, newYear]);

    setData((prev) => {
      const d = JSON.parse(JSON.stringify(prev));

      d.sections.forEach((section) => {
        section.groups.forEach((group) => {
          // Single row group
          if (group.isSingleRow) {
            group.values.push(newValues[group.id] ?? 0);
          }
          // Multi-row group
          if (group.rows) {
            group.rows.forEach((row) => row.values.push(newValues[row.id] ?? 0));
            // Auto-calculate group total
            if (group.totalRow) {
              const total = group.rows.reduce((sum, r) => sum + (newValues[r.id] ?? 0), 0);
              group.totalRow.values.push(total);
            }
          }
        });

        // Auto-calculate grand total
        if (section.grandTotal) {
          let grand = 0;
          section.groups.forEach((group) => {
            if (group.isSingleRow) grand += newValues[group.id] ?? 0;
            else if (group.rows) grand += group.rows.reduce((s, r) => s + (newValues[r.id] ?? 0), 0);
          });
          section.grandTotal.values.push(grand);
        }
      });

      return d;
    });

    showToast("31 MAR 2025 column added successfully!");
  };

  const yearAdded = years.includes("31 MAR 2025");

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0">

        {/* ── Top bar ───────────────────────────────── */}
        <header className="h-13 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-40 shadow-sm">
          <div className="flex items-center gap-2.5">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-brand-600">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-[17px] font-extrabold text-slate-900 tracking-tight">finoscale</span>
            <span className="ml-2 text-[11px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">Financial Statements</span>
          </div>
          <button
            onClick={handleReset}
            className="text-xs text-slate-400 hover:text-slate-600 transition-colors font-medium"
            title="Reset to original data"
          >
            ↺ Reset
          </button>
        </header>

        {/* ── Page content ──────────────────────────── */}
        <div className="p-5 flex-1">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">

            {/* Panel header */}
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                {/* Verified badge */}
                <div className="w-9 h-9 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <div>
                  <h1 className="text-[15px] font-bold text-slate-900 leading-tight">{data.company}</h1>
                  <p className="text-[11px] text-slate-400 mt-0.5 font-medium">CIN: {data.cin}</p>
                </div>
              </div>

              <button
                onClick={() => !yearAdded && setShowModal(true)}
                disabled={yearAdded}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all
                  ${yearAdded
                    ? "bg-emerald-100 text-emerald-700 cursor-default"
                    : "bg-brand-600 hover:bg-brand-700 text-white shadow-md shadow-brand-500/25 hover:shadow-lg hover:shadow-brand-500/30 hover:-translate-y-px"
                  }`}
              >
                {yearAdded ? (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    2025 Added
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    Add Latest Year Financials
                  </>
                )}
              </button>
            </div>

            {/* Tab bar */}
            <div className="flex items-center gap-1 px-5 pt-3 pb-0 border-b border-slate-100 bg-slate-50/50">
              <button className="px-4 py-2 text-[13px] font-semibold text-brand-600 border-b-2 border-brand-500 -mb-px bg-white rounded-t-lg">
                Assets
              </button>
              <button className="px-4 py-2 text-[13px] font-medium text-slate-400 hover:text-slate-600 rounded-t-lg transition-colors">
                Liabilities
              </button>
              <button className="px-4 py-2 text-[13px] font-medium text-slate-400 hover:text-slate-600 rounded-t-lg transition-colors">
                P&amp;L
              </button>
              <button className="px-4 py-2 text-[13px] font-medium text-slate-400 hover:text-slate-600 rounded-t-lg transition-colors">
                Cash Flow
              </button>
            </div>

            {/* Table */}
            <FinancialTable data={data} years={years} />

            {/* Footer note */}
            <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center gap-2">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <span className="text-[11px] text-slate-400">All figures in Indian Rupees (₹) · Data is indicative</span>
            </div>

          </div>
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <AddYearModal onClose={() => setShowModal(false)} onSubmit={handleAddYear} />
      )}

      {/* Toast */}
      {toast && <Toast message={toast.msg} type={toast.type} />}
    </div>
  );
}

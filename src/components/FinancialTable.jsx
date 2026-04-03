import React from "react";
import { formatIndianNumber } from "../utils/formatters";

const CalendarIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline-block mr-1 opacity-60">
    <rect x="3" y="4" width="18" height="18" rx="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const ValueCell = ({ value, bold = false, grand = false }) => (
  <td className={`px-4 py-2 text-right whitespace-nowrap font-mono text-[12.5px] tabular-nums
    ${grand ? "text-brand-700 font-bold text-[13px]" : bold ? "text-slate-800 font-semibold" : "text-slate-600"}`}>
    {formatIndianNumber(value)}
  </td>
);

const FinancialTable = ({ data, years }) => (
  <div className="overflow-x-auto scrollbar-thin">
    <table className="w-full border-collapse min-w-[900px] text-sm">

      {/* ── Head ─────────────────────────────────────────── */}
      <thead>
        <tr className="bg-slate-50 border-b-2 border-slate-200">
          <th className="text-left px-5 py-3 text-[11px] font-700 text-slate-500 uppercase tracking-widest w-64 min-w-[240px]">
            Particulars
          </th>
          {years.map((y) => (
            <th key={y} className="px-4 py-3 text-right min-w-[145px]">
              <span className="inline-flex items-center justify-end bg-white border border-slate-200 rounded-md px-2.5 py-1 text-[11px] font-medium text-slate-500 shadow-sm whitespace-nowrap">
                <CalendarIcon />{y}
              </span>
            </th>
          ))}
        </tr>
      </thead>

      {/* ── Body ─────────────────────────────────────────── */}
      <tbody>
        {data.sections.map((section) => (
          <React.Fragment key={section.id}>

            {/* Section label */}
            <tr>
              <td colSpan={years.length + 1} className="px-5 pt-5 pb-1 text-[13.5px] font-bold text-slate-900 tracking-tight">
                {section.title}
              </td>
            </tr>

            {section.groups.map((group) => (
              <React.Fragment key={group.id}>

                {/* Group heading */}
                <tr className="bg-slate-50/60">
                  <td colSpan={years.length + 1} className="px-5 py-2 text-[12.5px] font-semibold text-slate-700 border-t border-slate-100">
                    {group.title}
                  </td>
                </tr>

                {/* Single-row group (e.g. Capital Work In Progress) */}
                {group.isSingleRow && (
                  <tr className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors">
                    <td className="px-5 py-2 pl-9 text-[12.5px] text-slate-500">{group.title}</td>
                    {group.values.map((v, i) => <ValueCell key={i} value={v} />)}
                  </tr>
                )}

                {/* Multi-row group */}
                {group.rows?.map((row) => (
                  <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors">
                    <td className="px-5 py-2 pl-9 text-[12.5px] text-slate-500">{row.label}</td>
                    {row.values.map((v, i) => <ValueCell key={i} value={v} />)}
                  </tr>
                ))}

                {/* Group total */}
                {group.totalRow && (
                  <tr className="bg-slate-50 border-t border-b border-slate-200">
                    <td className="px-5 py-2.5 text-[12.5px] font-semibold text-slate-700">{group.totalRow.label}</td>
                    {group.totalRow.values.map((v, i) => <ValueCell key={i} value={v} bold />)}
                  </tr>
                )}

              </React.Fragment>
            ))}

            {/* Grand total */}
            {section.grandTotal && (
              <tr className="bg-brand-50 border-t-2 border-brand-300">
                <td className="px-5 py-3 text-[13px] font-bold text-brand-800">{section.grandTotal.label}</td>
                {section.grandTotal.values.map((v, i) => <ValueCell key={i} value={v} grand />)}
              </tr>
            )}

          </React.Fragment>
        ))}
      </tbody>
    </table>
  </div>
);

export default FinancialTable;

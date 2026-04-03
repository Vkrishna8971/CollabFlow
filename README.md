# Finoscale – Financial Statements (Tailwind Version)

A React + Tailwind CSS frontend to display and dynamically update financial statements.

## Tech Stack
- **React 18** (Create React App)
- **Tailwind CSS v3** for all styling
- **localStorage** for data persistence across page refreshes
- **No external UI library** — pure Tailwind utility classes

## Setup & Run

```bash
npm install
npm start
```

Opens at **http://localhost:3000**

## Features
- Financial data table with Indian number formatting
- Assets section: Net Fixed Assets, Capital WIP, Other Non-current, Current Assets
- **Add Latest Year Financials** button → 4-step modal form
- 31 MAR 2025 column dynamically added with auto-calculated totals
- **Data persists on refresh** via localStorage
- Reset button to restore original data

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx        ← Left nav (Tailwind)
│   ├── FinancialTable.jsx ← Data table (Tailwind)
│   └── AddYearModal.jsx   ← Multi-step form modal (Tailwind)
├── data/financialData.js  ← JSON data source
├── utils/formatters.js    ← Indian number formatter
├── App.jsx                ← Root, state, localStorage
└── index.css              ← Tailwind directives + Google Font
```

## Assumptions
1. Only Assets section is implemented per the screenshot
2. Group totals and grand total are auto-calculated (not manually entered)
3. Numbers are in Indian Rupees, formatted in Indian numbering system

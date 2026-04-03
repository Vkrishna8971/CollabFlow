const financialData = {
  company: "FLEMING LABORATORIES LIMITED",
  cin: "L24230MH1985PLC035656",
  years: ["31 MAR 2019", "31 MAR 2020", "31 MAR 2021", "31 MAR 2022", "31 MAR 2023", "31 MAR 2024"],
  sections: [
    {
      id: "assets",
      title: "Assets",
      groups: [
        {
          id: "net_fixed_assets",
          title: "Net Fixed Assets",
          isGroup: true,
          rows: [
            { id: "tangible_assets",   label: "Tangible Assets",   values: [4671710000, 4582330000, 6249200000, 6151680000, 7972540000, 7572000000] },
            { id: "intangible_assets", label: "Intangible Assets", values: [0, 0, 0, 0, 0, 0] }
          ],
          totalRow: {
            id: "total_nfa",
            label: "Total Net Fixed Assets",
            values: [4671710000, 4582330000, 6249200000, 6151680000, 7972540000, 7572000000]
          }
        },
        {
          id: "capital_work_in_progress",
          title: "Capital Work In Progress",
          isSingleRow: true,
          values: [0, 0, 0, 1229180000, 367180000, 1077610000]
        },
        {
          id: "other_non_current_assets",
          title: "Other Non-current Assets",
          isGroup: true,
          rows: [
            { id: "non_current_investments", label: "Non Current Investments",        values: [445000, 300000, 100000, 151000000, 901000000, 2367000000] },
            { id: "net_deferred_tax_assets", label: "Net Deferred Tax Assets",        values: [0, 0, 0, 0, 0, 0] },
            { id: "long_term_loans",         label: "Long Term Loans and Advances",   values: [9873000, 7171000, 0, 0, 0, 1500000000] },
            { id: "other_non_current",       label: "Other Non Current Assets",       values: [1030000, 0, 0, 310100000, 0, 0] }
          ],
          totalRow: {
            id: "total_onca",
            label: "Total Other Non Current Assets",
            values: [113480000, 74710000, 1000000, 461010000, 901000000, 3867000000]
          }
        },
        {
          id: "current_assets",
          title: "Current Assets",
          isGroup: true,
          rows: [
            { id: "current_investments", label: "Current Investments",              values: [0, 0, 0, 0, 0, 0] },
            { id: "inventories",         label: "Inventories",                      values: [1303580000, 1287860000, 1287880000, 2110610000, 2115120000, 3003620000] },
            { id: "trade_receivables",   label: "Trade Receivables",                values: [3954880000, 4345430000, 3256600000, 3979000000, 4389900000, 4974610000] },
            { id: "cash_bank",           label: "Cash And Bank Balances",           values: [176610000, 193500000, 193680000, 864560000, 587130000, 125050000] },
            { id: "short_term_loans",    label: "Short Term Loans And Advances",    values: [105170000, 183370000, 175080000, 9766000, 175860000, 190540000] },
            { id: "other_current_assets",label: "Other Current Assets",             values: [1419820000, 1221570000, 749500000, 686780000, 376760000, 318870000] }
          ],
          totalRow: {
            id: "total_ca",
            label: "Total Current Assets",
            values: [6960600000, 7231300000, 5662800000, 7727510000, 7644770000, 8612690000]
          }
        }
      ],
      grandTotal: {
        id: "total_assets",
        label: "Total Assets",
        values: [11745250000, 11888770000, 11913000000, 15569380000, 16885490000, 21129300000]
      }
    }
  ]
};

export default financialData;

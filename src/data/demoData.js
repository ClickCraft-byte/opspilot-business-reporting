
export const revenueData = [
  { month: "Jan", revenue: 18500, expenses: 9200 },
  { month: "Feb", revenue: 22000, expenses: 10800 },
  { month: "Mar", revenue: 19800, expenses: 9500 },
  { month: "Apr", revenue: 27500, expenses: 13200 },
  { month: "May", revenue: 24800, expenses: 11900 },
  { month: "Jun", revenue: 32000, expenses: 14500 },
  { month: "Jul", revenue: 29800, expenses: 13800 },
  { month: "Aug", revenue: 36500, expenses: 16100 },
  { month: "Sep", revenue: 34200, expenses: 15200 },
  { month: "Oct", revenue: 41000, expenses: 17800 },
  { month: "Nov", revenue: 38600, expenses: 16900 },
  { month: "Dec", revenue: 46800, expenses: 19200 }
];

export const initialSales = [
  { id: "INV-1042", customer: "Nova Technologies", date: "2026-12-22", amount: 4800, status: "Paid" },
  { id: "INV-1041", customer: "Bright Labs", date: "2026-12-21", amount: 3250, status: "Pending" },
  { id: "INV-1040", customer: "CloudPeak Studio", date: "2026-12-19", amount: 7200, status: "Paid" },
  { id: "INV-1039", customer: "Vertex Solutions", date: "2026-12-18", amount: 1950, status: "Overdue" },
  { id: "INV-1038", customer: "PixelWorks", date: "2026-12-16", amount: 5600, status: "Paid" },
  { id: "INV-1037", customer: "Apex Digital", date: "2026-12-14", amount: 2800, status: "Pending" }
];

export const initialExpenses = [
  { id: "EXP-501", title: "Software subscriptions", category: "Technology", date: "2026-12-22", amount: 850 },
  { id: "EXP-502", title: "Marketing campaign", category: "Marketing", date: "2026-12-20", amount: 1450 },
  { id: "EXP-503", title: "Office operations", category: "Operations", date: "2026-12-18", amount: 620 },
  { id: "EXP-504", title: "Contractor payment", category: "People", date: "2026-12-15", amount: 2100 },
  { id: "EXP-505", title: "Cloud hosting", category: "Technology", date: "2026-12-12", amount: 430 }
];

export const expenseBreakdown = [
  { name: "Technology", value: 35 },
  { name: "Marketing", value: 25 },
  { name: "Operations", value: 20 },
  { name: "People", value: 20 }
];

export const initialReports = [
  { id: 1, name: "Monthly Revenue Report", type: "Financial", date: "Dec 22, 2026", format: "PDF" },
  { id: 2, name: "Sales Performance", type: "Sales", date: "Dec 20, 2026", format: "CSV" },
  { id: 3, name: "Expense Breakdown", type: "Financial", date: "Dec 18, 2026", format: "PDF" }
];

export const kpis = [
  { name: "Monthly Recurring Revenue", value: "₹4.68L", target: "₹5.00L", progress: 94, trend: "+12.8%" },
  { name: "Customer Acquisition", value: "128", target: "150", progress: 85, trend: "+8.4%" },
  { name: "Customer Retention", value: "92.4%", target: "95%", progress: 97, trend: "+2.1%" },
  { name: "Profit Margin", value: "58.9%", target: "60%", progress: 98, trend: "+5.6%" }
];

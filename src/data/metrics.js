// Pre-computed metrics from the workbook's Metric_Examples sheet.
// Each entry = one developer x one month.
// Fields: issues_done, merged_prs, prod_deployments, escaped_bugs,
//         avg_cycle_time_days, avg_lead_time_days, bug_rate_pct, pattern_hint

export const metrics = [
  {
    developer_id: "DEV-001", month: "2026-03", developer_name: "Ava Chen",
    manager_id: "MGR-01", team_name: "Payments API",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 0,
    avg_cycle_time_days: 4.0, avg_lead_time_days: 2.4, bug_rate_pct: 0, pattern_hint: "Healthy flow",
    avg_review_wait_hours: 12.6,
  },
  {
    developer_id: "DEV-001", month: "2026-04", developer_name: "Ava Chen",
    manager_id: "MGR-01", team_name: "Payments API",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 0,
    avg_cycle_time_days: 3.9, avg_lead_time_days: 3.4, bug_rate_pct: 0, pattern_hint: "Healthy flow",
    avg_review_wait_hours: 10.3,
  },
  {
    developer_id: "DEV-002", month: "2026-03", developer_name: "Noah Patel",
    manager_id: "MGR-01", team_name: "Payments API",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 0,
    avg_cycle_time_days: 5.9, avg_lead_time_days: 4.3, bug_rate_pct: 0, pattern_hint: "Healthy flow",
    avg_review_wait_hours: 24.2,
  },
  {
    developer_id: "DEV-002", month: "2026-04", developer_name: "Noah Patel",
    manager_id: "MGR-01", team_name: "Payments API",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 1,
    avg_cycle_time_days: 5.4, avg_lead_time_days: 3.8, bug_rate_pct: 50, pattern_hint: "Quality watch",
    avg_review_wait_hours: 24.0,
  },
  {
    developer_id: "DEV-006", month: "2026-03", developer_name: "Ishan Mehta",
    manager_id: "MGR-01", team_name: "Payments API",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 0,
    avg_cycle_time_days: 3.8, avg_lead_time_days: 2.4, bug_rate_pct: 0, pattern_hint: "Healthy flow",
    avg_review_wait_hours: 9.6,
  },
  {
    developer_id: "DEV-006", month: "2026-04", developer_name: "Ishan Mehta",
    manager_id: "MGR-01", team_name: "Payments API",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 1,
    avg_cycle_time_days: 3.7, avg_lead_time_days: 2.4, bug_rate_pct: 50, pattern_hint: "Quality watch",
    avg_review_wait_hours: 6.0,
  },
  {
    developer_id: "DEV-003", month: "2026-03", developer_name: "Mia Lopez",
    manager_id: "MGR-02", team_name: "Checkout Web",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 1,
    avg_cycle_time_days: 4.1, avg_lead_time_days: 3.9, bug_rate_pct: 50, pattern_hint: "Quality watch",
    avg_review_wait_hours: 17.3,
  },
  {
    developer_id: "DEV-003", month: "2026-04", developer_name: "Mia Lopez",
    manager_id: "MGR-02", team_name: "Checkout Web",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 0,
    avg_cycle_time_days: 3.1, avg_lead_time_days: 3.6, bug_rate_pct: 0, pattern_hint: "Healthy flow",
    avg_review_wait_hours: 11.0,
  },
  {
    developer_id: "DEV-004", month: "2026-03", developer_name: "Lucas Reed",
    manager_id: "MGR-02", team_name: "Checkout Web",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 0,
    avg_cycle_time_days: 3.9, avg_lead_time_days: 2.1, bug_rate_pct: 0, pattern_hint: "Healthy flow",
    avg_review_wait_hours: 9.2,
  },
  {
    developer_id: "DEV-004", month: "2026-04", developer_name: "Lucas Reed",
    manager_id: "MGR-02", team_name: "Checkout Web",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 0,
    avg_cycle_time_days: 3.6, avg_lead_time_days: 2.9, bug_rate_pct: 0, pattern_hint: "Healthy flow",
    avg_review_wait_hours: 13.9,
  },
  {
    developer_id: "DEV-008", month: "2026-03", developer_name: "Zara Khan",
    manager_id: "MGR-02", team_name: "Checkout Web",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 0,
    avg_cycle_time_days: 3.8, avg_lead_time_days: 3.2, bug_rate_pct: 0, pattern_hint: "Healthy flow",
    avg_review_wait_hours: 20.2,
  },
  {
    developer_id: "DEV-008", month: "2026-04", developer_name: "Zara Khan",
    manager_id: "MGR-02", team_name: "Checkout Web",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 1,
    avg_cycle_time_days: 3.9, avg_lead_time_days: 3.4, bug_rate_pct: 50, pattern_hint: "Quality watch",
    avg_review_wait_hours: 19.1,
  },
  {
    developer_id: "DEV-005", month: "2026-03", developer_name: "Emma Roy",
    manager_id: "MGR-03", team_name: "Mobile Growth",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 1,
    avg_cycle_time_days: 6.0, avg_lead_time_days: 5.0, bug_rate_pct: 50, pattern_hint: "Quality watch",
    avg_review_wait_hours: 21.0,
  },
  {
    developer_id: "DEV-005", month: "2026-04", developer_name: "Emma Roy",
    manager_id: "MGR-03", team_name: "Mobile Growth",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 0,
    avg_cycle_time_days: 6.5, avg_lead_time_days: 4.7, bug_rate_pct: 0, pattern_hint: "Needs review",
    avg_review_wait_hours: 15.0,
  },
  {
    developer_id: "DEV-007", month: "2026-03", developer_name: "Owen Brooks",
    manager_id: "MGR-03", team_name: "Mobile Growth",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 1,
    avg_cycle_time_days: 4.6, avg_lead_time_days: 4.3, bug_rate_pct: 50, pattern_hint: "Quality watch",
    avg_review_wait_hours: 16.6,
  },
  {
    developer_id: "DEV-007", month: "2026-04", developer_name: "Owen Brooks",
    manager_id: "MGR-03", team_name: "Mobile Growth",
    issues_done: 2, merged_prs: 2, prod_deployments: 2, escaped_bugs: 0,
    avg_cycle_time_days: 4.8, avg_lead_time_days: 3.7, bug_rate_pct: 0, pattern_hint: "Healthy flow",
    avg_review_wait_hours: 15.5,
  },
];

// Manager-level rollups
export const managerMetrics = [
  { manager_id: "MGR-01", manager_name: "Rina Kapoor",  month: "2026-03", team_size: 3, avg_lead_time_days: 3.0, avg_cycle_time_days: 4.5, avg_bug_rate_pct: 0,    signal: "Healthy flow" },
  { manager_id: "MGR-01", manager_name: "Rina Kapoor",  month: "2026-04", team_size: 3, avg_lead_time_days: 3.2, avg_cycle_time_days: 4.3, avg_bug_rate_pct: 33.3, signal: "Watch bottlenecks" },
  { manager_id: "MGR-02", manager_name: "Samir Gupta",  month: "2026-03", team_size: 3, avg_lead_time_days: 3.0, avg_cycle_time_days: 3.9, avg_bug_rate_pct: 16.7, signal: "Watch bottlenecks" },
  { manager_id: "MGR-02", manager_name: "Samir Gupta",  month: "2026-04", team_size: 3, avg_lead_time_days: 3.3, avg_cycle_time_days: 3.5, avg_bug_rate_pct: 16.7, signal: "Watch bottlenecks" },
  { manager_id: "MGR-03", manager_name: "Priya Nair",   month: "2026-03", team_size: 2, avg_lead_time_days: 4.6, avg_cycle_time_days: 5.3, avg_bug_rate_pct: 50,   signal: "Watch bottlenecks" },
  { manager_id: "MGR-03", manager_name: "Priya Nair",   month: "2026-04", team_size: 2, avg_lead_time_days: 4.2, avg_cycle_time_days: 5.7, avg_bug_rate_pct: 0,    signal: "Healthy flow" },
];

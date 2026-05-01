// Data-driven interpretation and next steps for each pattern + metric combination.
// The IC view uses this to show "why" behind the numbers.

export function getInterpretation(metric) {
  const { pattern_hint, avg_cycle_time_days, avg_lead_time_days, bug_rate_pct, avg_review_wait_hours } = metric;

  const highCycleTime = avg_cycle_time_days > 5;
  const highLeadTime = avg_lead_time_days > 4;
  const highReviewWait = avg_review_wait_hours > 20;
  const hasBugs = bug_rate_pct > 0;

  if (pattern_hint === "Healthy flow") {
    return {
      summary: "Things are moving well. Work is completing at a steady pace and reaching production without quality issues.",
      details: [
        avg_cycle_time_days <= 4
          ? `Cycle time of ${avg_cycle_time_days}d is solid — tickets aren't sitting idle once started.`
          : `Cycle time of ${avg_cycle_time_days}d is acceptable but has room to tighten.`,
        avg_lead_time_days <= 3
          ? `Lead time of ${avg_lead_time_days}d means changes reach users quickly after the PR opens.`
          : `Lead time of ${avg_lead_time_days}d is reasonable — deployment pipeline is not a bottleneck.`,
        `No escaped bugs this month — quality checks are holding.`,
      ],
    };
  }

  if (pattern_hint === "Quality watch") {
    const bugContext = `Bug rate is ${bug_rate_pct}% — at least one issue shipped with a defect that escaped to production.`;
    const reviewContext = highReviewWait
      ? `Review wait averaged ${avg_review_wait_hours.toFixed(1)}h, which may be compressing the time available for thorough review.`
      : `Review wait was ${avg_review_wait_hours.toFixed(1)}h — reviewers are responding, but the bug still slipped through.`;

    return {
      summary: "Delivery pace is fine, but a production bug escaped this month. The focus should be on understanding why it slipped through, not on slowing down.",
      details: [
        bugContext,
        reviewContext,
        highCycleTime
          ? `Cycle time of ${avg_cycle_time_days}d suggests tickets may be larger or more complex than ideal.`
          : `Cycle time of ${avg_cycle_time_days}d is reasonable — the issue is likely in testing coverage, not speed.`,
      ],
    };
  }

  if (pattern_hint === "Needs review") {
    return {
      summary: "No bugs this month, but cycle time is elevated. Work is taking longer to complete once started — worth understanding if this is complexity, scope, or blockers.",
      details: [
        `Cycle time of ${avg_cycle_time_days}d is above the healthy range. This could mean tickets are too large, there are mid-sprint blockers, or context switching is happening.`,
        highLeadTime
          ? `Lead time of ${avg_lead_time_days}d also suggests the path from PR to production has friction.`
          : `Lead time of ${avg_lead_time_days}d is acceptable — the delay is in development, not deployment.`,
        `No escaped bugs — quality is holding, but the pace needs attention.`,
      ],
    };
  }

  return {
    summary: "Metrics are available. Review the numbers below to understand the current state.",
    details: [],
  };
}

export function getNextSteps(metric) {
  const { pattern_hint, avg_cycle_time_days, avg_lead_time_days, bug_rate_pct, avg_review_wait_hours } = metric;

  const highReviewWait = avg_review_wait_hours > 20;
  const highCycleTime = avg_cycle_time_days > 5;
  const highLeadTime = avg_lead_time_days > 4;

  if (pattern_hint === "Healthy flow") {
    return [
      { action: "Keep ticket scope small", reason: "Consistent cycle time suggests the current sizing is working — protect it." },
      { action: "Document what's working", reason: "A healthy month is a good time to note what practices are keeping quality and speed stable." },
    ];
  }

  if (pattern_hint === "Quality watch") {
    const steps = [];
    if (highReviewWait) {
      steps.push({ action: "Reduce PR size to speed up review", reason: `Review wait of ${avg_review_wait_hours.toFixed(1)}h suggests reviewers are taking longer — smaller PRs are easier to review thoroughly.` });
    } else {
      steps.push({ action: "Add a test for the escaped bug's scenario", reason: "The review happened quickly, so the gap is likely in test coverage, not reviewer attention." });
    }
    steps.push({ action: "Separate review delay from deployment delay", reason: "Before prescribing a fix, check whether the bug came from a rushed review or a missing test case." });
    return steps;
  }

  if (pattern_hint === "Needs review") {
    const steps = [];
    if (highCycleTime) {
      steps.push({ action: "Break down the next large ticket before starting", reason: `Cycle time of ${avg_cycle_time_days}d suggests scope may be too wide — smaller units of work complete faster and are easier to review.` });
    }
    if (highLeadTime) {
      steps.push({ action: "Check for deployment pipeline delays", reason: `Lead time of ${avg_lead_time_days}d is elevated — it's worth checking if CI/CD wait time is adding to the total.` });
    }
    if (!highCycleTime && !highLeadTime) {
      steps.push({ action: "Identify mid-sprint blockers", reason: "Cycle time is high but ticket scope looks normal — check for waiting states or context switching." });
    }
    return steps;
  }

  return [
    { action: "Review metrics with your team lead", reason: "Use the numbers as a starting point for a conversation, not a verdict." },
  ];
}

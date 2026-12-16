export function getStats(cases) {
  const stats = {
    total: cases.length,
    open: 0,
    inProgress: 0,
    closed: 0,
    upcomingHearings: 0
  };

  const now = new Date();
  const in30Days = new Date();
  in30Days.setDate(now.getDate() + 30);

  cases.forEach((c) => {
    if (c.status === "Open") stats.open++;
    else if (c.status === "In Progress") stats.inProgress++;
    else if (c.status === "Closed") stats.closed++;

    if (c.hearing) {
      const hearingDate = new Date(c.hearing);
      if (hearingDate >= now && hearingDate <= in30Days) {
        stats.upcomingHearings++;
      }
    }
  });

  return stats;
}

export function namesById(users) {
  const map = {};
  users.forEach((u) => {
    map[u.id] = u.name;
  });
  return map;
}

export function getMonthlyCaseData(cases) {
  const months = [];
  const now = new Date();
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const label = d.toLocaleString("en-US", { month: "short" }) +
                  " " + String(d.getFullYear()).slice(2);
    months.push({ month: label, year: d.getFullYear(), monthIndex: d.getMonth(), filed: 0 });
  }

  cases.forEach((c) => {
    if (!c.filed) return;
    const [y, m] = c.filed.split("-").map(Number);
    const slot = months.find(s => s.year === y && s.monthIndex === m - 1);
    if (slot) slot.filed++;
  });

  const total = months.reduce((sum, s) => sum + s.filed, 0);
  let running = 0;
  return months.map(({ month, filed }) => {
    running += filed;
    return {
      month,
      filed,
      cumulative: running,
      cumulativePercent: total > 0 ? Math.round(running * 100 / total) : 0,
    };
  });
}

export function getAverageFiled(monthlyData) {
  if (!monthlyData.length) return 0;
  const total = monthlyData.reduce((sum, m) => sum + m.filed, 0);
  return Math.round((total / monthlyData.length) * 10) / 10;
}

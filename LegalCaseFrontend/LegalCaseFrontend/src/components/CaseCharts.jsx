import React from "react";
import {
  ResponsiveContainer,
  LineChart, Line,
  ComposedChart, Bar,
  XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
  ReferenceLine,
} from "recharts";
import { getMonthlyCaseData, getAverageFiled } from "../utils/stats";

function CaseCharts({ cases, title }) {
  const monthly = getMonthlyCaseData(cases);
  const average = getAverageFiled(monthly);

  const hasData = monthly.some((m) => m.filed > 0);

  return (
    <section className="charts-section">
      <p className="section-title">{title}</p>
      <p className="section-sub">Based on cases filed in the last 12 months.</p>

      {!hasData ? (
        <p style={{ color: "var(--text-muted)", padding: "24px 0" }}>
          No cases filed in the last 12 months yet.
        </p>
      ) : (
        <div className="charts-grid">

          <div className="chart-card">
            <p className="chart-title">Cases Filed per Month</p>
            <p className="chart-subtitle">
              Trend of new cases — dashed line shows the monthly average.
            </p>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={monthly}>
                <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="filed"
                  name="Cases filed"
                  stroke="#2f6fc6"
                  strokeWidth={3}
                  dot={{ r: 5, fill: "#2f6fc6" }}
                  activeDot={{ r: 7 }}
                />

                <ReferenceLine
                  y={average}
                  stroke="#e07b1a"
                  strokeDasharray="5 5"
                  label={{
                    value: `Average (${average})`,
                    position: "insideBottomRight",
                    fill: "#e07b1a",
                    fontSize: 11,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <p className="chart-title">Monthly Cases &amp; Cumulative Growth</p>
            <p className="chart-subtitle">
              Bars = new cases each month. Line = cumulative % of all cases filed.
            </p>
            <ResponsiveContainer width="100%" height={280}>
              <ComposedChart data={monthly}>
                <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />

                <YAxis yAxisId="left" allowDecimals={false} tick={{ fontSize: 11 }} />

                <YAxis
                  yAxisId="right"
                  orientation="right"
                  domain={[0, 100]}
                  unit="%"
                  tick={{ fontSize: 11 }}
                />

                <Tooltip />
                <Legend />

                <Bar
                  yAxisId="left"
                  dataKey="filed"
                  name="New cases"
                  fill="#5f9ddd"
                  radius={[4, 4, 0, 0]}
                />

                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="cumulativePercent"
                  name="Cumulative %"
                  stroke="#0b3d73"
                  strokeWidth={3}
                  dot={{ r: 5, fill: "#0b3d73" }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

        </div>
      )}
    </section>
  );
}

export default CaseCharts;

'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', workflows: 12, successRate: 95 },
  { name: 'Feb', workflows: 19, successRate: 92 },
  { name: 'Mar', workflows: 15, successRate: 98 },
  { name: 'Apr', workflows: 18, successRate: 94 },
  { name: 'May', workflows: 10, successRate: 96 },
  { name: 'Jun', workflows: 14, successRate: 97 },
];

export default function N8NStats() {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip />
          <Legend />
          <Line yAxisId="left" type="monotone" dataKey="workflows" stroke="#8b5cf6" name="Workflows" activeDot={{ r: 8 }} />
          <Line yAxisId="right" type="monotone" dataKey="successRate" stroke="#ef4444" name="Success Rate (%)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
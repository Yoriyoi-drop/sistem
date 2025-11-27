'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', workflows: 4, processingTime: 12.5 },
  { name: 'Feb', workflows: 3, processingTime: 10.2 },
  { name: 'Mar', workflows: 6, processingTime: 11.8 },
  { name: 'Apr', workflows: 8, processingTime: 14.1 },
  { name: 'May', workflows: 5, processingTime: 9.5 },
  { name: 'Jun', workflows: 7, processingTime: 13.2 },
];

export default function LangGraphStats() {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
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
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="workflows" fill="#3b82f6" name="Workflows" />
          <Bar dataKey="processingTime" fill="#10b981" name="Avg. Time (s)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
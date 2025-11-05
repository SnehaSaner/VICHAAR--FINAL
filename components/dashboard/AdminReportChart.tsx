
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface AdminReportChartProps {
  data: { name: string; workload: number }[];
}

export const AdminReportChart = ({ data }: AdminReportChartProps) => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart
          data={data}
          margin={{
            top: 5, right: 30, left: 20, bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
          <XAxis dataKey="name" stroke="#a0aec0" />
          <YAxis stroke="#a0aec0" />
          <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: '1px solid #4a5568' }} />
          <Legend />
          <Bar dataKey="workload" fill="#06b6d4" name="Assigned Publications" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

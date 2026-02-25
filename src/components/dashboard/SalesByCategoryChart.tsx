import React, { useMemo } from 'react';
import { SalesRow } from '@/types';
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const COLORS = ['#2E7D32', '#4CAF50', '#81C784', '#A5D6A7', '#1B5E20', '#388E3C'];

export function SalesByCategoryChart({ data }: { data: SalesRow[] }) {
    const chartData = useMemo(() => {
        const map: Record<string, number> = {};
        data.forEach(d => {
            map[d.Category] = (map[d.Category] || 0) + d['Total Amount'];
        });
        return Object.entries(map).map(([name, value]) => ({ name, value }));
    }, [data]);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                    labelLine={false}
                >
                    {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip
                    formatter={(val: any) => [`₪${val.toLocaleString()}`, 'סכום']}
                    contentStyle={{ direction: 'rtl', textAlign: 'right' }}
                />
            </PieChart>
        </ResponsiveContainer>
    );
}

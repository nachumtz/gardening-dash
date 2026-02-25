import React, { useMemo } from 'react';
import { SalesRow } from '@/types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const COLORS = ['#2E7D32', '#4CAF50', '#81C784', '#A5D6A7', '#1B5E20', '#388E3C'];

export function SalesByAgentChart({ data }: { data: SalesRow[] }) {
    const chartData = useMemo(() => {
        const map: Record<string, number> = {};
        data.forEach(d => {
            map[d['Sales Agent']] = (map[d['Sales Agent']] || 0) + d['Total Amount'];
        });
        return Object.entries(map)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value);
    }, [data]);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 0, left: 30, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }} />
                <YAxis
                    tickFormatter={(val) => `₪${val.toLocaleString()}`}
                    tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }}
                    width={80}
                />
                <Tooltip
                    formatter={(val: any) => [`₪${val.toLocaleString()}`, 'סכום']}
                    labelStyle={{ color: 'black' }}
                    contentStyle={{ direction: 'rtl', textAlign: 'right' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}

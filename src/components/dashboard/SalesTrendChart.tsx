import React, { useMemo } from 'react';
import { SalesRow } from '@/types';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export function SalesTrendChart({ data }: { data: SalesRow[] }) {
    const chartData = useMemo(() => {
        const map: Record<string, number> = {};
        data.forEach(d => {
            const ds = d.Date.toISOString().split('T')[0];
            map[ds] = (map[ds] || 0) + d['Total Amount'];
        });
        return Object.entries(map)
            .map(([date, value]) => ({ date, value }))
            .sort((a, b) => a.date.localeCompare(b.date));
    }, [data]);

    const formatDate = (dateStr: string) => {
        const d = new Date(dateStr);
        return `${d.getDate()}/${d.getMonth() + 1}`;
    };

    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 0, left: 30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0E0E0" />
                <XAxis
                    dataKey="date"
                    tickFormatter={formatDate}
                    tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }}
                />
                <YAxis
                    tickFormatter={(val) => `₪${val.toLocaleString()}`}
                    tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }}
                    width={80}
                />
                <Tooltip
                    labelFormatter={(label) => formatDate(String(label))}
                    formatter={(val: any) => [`₪${val.toLocaleString()}`, 'סכום']}
                    contentStyle={{ direction: 'rtl', textAlign: 'right' }}
                />
                <Line type="monotone" dataKey="value" stroke="var(--color-primary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--color-primary)' }} activeDot={{ r: 6, fill: 'var(--color-primary)', stroke: 'white', strokeWidth: 2 }} />
            </LineChart>
        </ResponsiveContainer>
    );
}

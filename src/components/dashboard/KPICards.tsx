import React from 'react';
import { KPIs } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui';
import { CircleDollarSign, Hash, TrendingUp, Trophy } from 'lucide-react';

export function KPICards({ kpis }: { kpis: KPIs }) {
    const formatCurrency = (val: number) => `₪${val.toLocaleString('he-IL', { maximumFractionDigits: 0 })}`;

    return (
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            <Card className="border-t-4 border-t-[var(--color-chart-1)]">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-[var(--color-text-secondary)]">סה"כ הכנסות</CardTitle>
                    <CircleDollarSign className="h-4 w-4" style={{ color: 'var(--color-chart-1)' }} />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold" style={{ color: 'var(--color-chart-1)' }}>{formatCurrency(kpis.totalRevenue)}</div>
                </CardContent>
            </Card>
            <Card className="border-t-4 border-t-[var(--color-chart-5)]">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-[var(--color-text-secondary)]">סה"כ עסקאות</CardTitle>
                    <Hash className="h-4 w-4" style={{ color: 'var(--color-chart-5)' }} />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold" style={{ color: 'var(--color-chart-5)' }}>{kpis.totalTransactions.toLocaleString('he-IL')}</div>
                </CardContent>
            </Card>
            <Card className="border-t-4 border-t-[var(--color-chart-3)]">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-[var(--color-text-secondary)]">ממוצע עסקה</CardTitle>
                    <TrendingUp className="h-4 w-4" style={{ color: 'var(--color-chart-3)' }} />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold" style={{ color: 'var(--color-chart-3)' }}>{formatCurrency(kpis.avgTransaction)}</div>
                </CardContent>
            </Card>
            <Card className="border-t-4 border-t-[var(--color-chart-4)]">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-[var(--color-text-secondary)]">סוכן מוביל</CardTitle>
                    <Trophy className="h-4 w-4" style={{ color: 'var(--color-chart-4)' }} />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold truncate" style={{ color: 'var(--color-chart-4)' }} title={kpis.topAgent}>{kpis.topAgent}</div>
                    <p className="text-xs text-[var(--color-text-secondary)] mt-1">{formatCurrency(kpis.topAgentRevenue)}</p>
                </CardContent>
            </Card>
        </div>
    );
}

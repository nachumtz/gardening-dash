import { useMemo } from 'react';
import { SalesRow, KPIs } from '../types';

export function useKPIs(filteredData: SalesRow[]): KPIs {
    return useMemo(() => {
        let totalRevenue = 0;
        let totalTransactions = filteredData.length;

        // Group exactly by agent
        const agentSales: Record<string, number> = {};

        for (const row of filteredData) {
            totalRevenue += row['Total Amount'];

            const agent = row['Sales Agent'];
            agentSales[agent] = (agentSales[agent] || 0) + row['Total Amount'];
        }

        const avgTransaction = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

        let topAgent = '-';
        let topAgentRevenue = 0;

        for (const [agent, revenue] of Object.entries(agentSales)) {
            if (revenue > topAgentRevenue) {
                topAgentRevenue = revenue;
                topAgent = agent;
            }
        }

        return {
            totalRevenue,
            totalTransactions,
            avgTransaction,
            topAgent,
            topAgentRevenue
        };
    }, [filteredData]);
}

import { useState, useMemo } from 'react';
import { SalesRow, FilterState } from '../types';

export function useFilters(rawData: SalesRow[]) {
    const [filterState, setFilterState] = useState<FilterState>({
        dateRange: [undefined, undefined],
        categories: [],
        agents: [],
        paymentMethods: [],
    });

    const filteredData = useMemo(() => {
        return rawData.filter(row => {
            // Date filter
            const [start, end] = filterState.dateRange;
            if (start && row.Date < start) return false;
            if (end && row.Date > end) return false;

            // Category filter
            if (filterState.categories.length > 0 && !filterState.categories.includes(row.Category)) {
                return false;
            }

            // Agents filter
            if (filterState.agents.length > 0 && !filterState.agents.includes(row['Sales Agent'])) {
                return false;
            }

            // Payment Methods filter
            if (filterState.paymentMethods.length > 0 && !filterState.paymentMethods.includes(row['Payment Method'])) {
                return false;
            }

            return true;
        });
    }, [rawData, filterState]);

    return { filterState, setFilterState, filteredData };
}

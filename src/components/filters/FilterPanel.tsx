import React, { useMemo } from 'react';
import { FilterState, SalesRow } from '@/types';
import { MultiSelect } from './MultiSelect';
import { DateRangePicker } from './DateRangePicker';

interface FilterPanelProps {
    rawData: SalesRow[];
    filterState: FilterState;
    setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
}

export function FilterPanel({ rawData, filterState, setFilterState }: FilterPanelProps) {
    const options = useMemo(() => {
        const cats = new Set<string>();
        const agents = new Set<string>();
        const payments = new Set<string>();
        let minD = rawData[0]?.Date;
        let maxD = rawData[0]?.Date;

        rawData.forEach(row => {
            cats.add(row.Category);
            agents.add(row['Sales Agent']);
            payments.add(row['Payment Method']);

            if (row.Date < minD) minD = row.Date;
            if (row.Date > maxD) maxD = row.Date;
        });

        return {
            categories: Array.from(cats).sort(),
            agents: Array.from(agents).sort(),
            paymentMethods: Array.from(payments).sort(),
            minDate: minD,
            maxDate: maxD,
        };
    }, [rawData]);

    return (
        <div className="flex flex-col gap-6 w-full">
            <div className="flex flex-col gap-2">
                <label className="text-[11px] uppercase font-semibold text-[var(--color-text-secondary)]">טווח תאריכים</label>
                <DateRangePicker
                    startDate={filterState.dateRange[0]}
                    endDate={filterState.dateRange[1]}
                    onChange={(range) => setFilterState(s => ({ ...s, dateRange: range }))}
                    minDate={options.minDate}
                    maxDate={options.maxDate}
                />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-[11px] uppercase font-semibold text-[var(--color-text-secondary)]">קטגוריה</label>
                <MultiSelect
                    options={options.categories}
                    value={filterState.categories}
                    onChange={(val) => setFilterState(s => ({ ...s, categories: val }))}
                    placeholder="כל הקטגוריות"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-[11px] uppercase font-semibold text-[var(--color-text-secondary)]">סוכן מכירות</label>
                <MultiSelect
                    options={options.agents}
                    value={filterState.agents}
                    onChange={(val) => setFilterState(s => ({ ...s, agents: val }))}
                    placeholder="כל הסוכנים"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-[11px] uppercase font-semibold text-[var(--color-text-secondary)]">אמצעי תשלום</label>
                <MultiSelect
                    options={options.paymentMethods}
                    value={filterState.paymentMethods}
                    onChange={(val) => setFilterState(s => ({ ...s, paymentMethods: val }))}
                    placeholder="כל אמצעי התשלום"
                />
            </div>
        </div>
    );
}

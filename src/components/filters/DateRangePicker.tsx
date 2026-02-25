import React from 'react';

interface DateRangePickerProps {
    startDate?: Date;
    endDate?: Date;
    onChange: (range: [Date | undefined, Date | undefined]) => void;
    minDate?: Date;
    maxDate?: Date;
}

export function DateRangePicker({ startDate, endDate, onChange, minDate, maxDate }: DateRangePickerProps) {
    const parseDate = (val: string) => {
        if (!val) return undefined;
        const d = new Date(val);
        return isNaN(d.getTime()) ? undefined : d;
    };

    const formatDate = (d?: Date) => {
        if (!d || isNaN(d.getTime())) return '';
        return d.toISOString().split('T')[0];
    };

    return (
        <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-1">
                <label className="text-[11px] text-[var(--color-text-secondary)]">מתאריך</label>
                <input
                    type="date"
                    className="flex h-10 w-full rounded-md border border-[var(--color-primary-border)] bg-[var(--color-card-bg)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                    value={formatDate(startDate)}
                    onChange={(e) => onChange([parseDate(e.target.value), endDate])}
                    min={formatDate(minDate)}
                    max={formatDate(maxDate)}
                />
            </div>
            <div className="flex flex-col gap-1">
                <label className="text-[11px] text-[var(--color-text-secondary)]">עד תאריך</label>
                <input
                    type="date"
                    className="flex h-10 w-full rounded-md border border-[var(--color-primary-border)] bg-[var(--color-card-bg)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                    value={formatDate(endDate)}
                    onChange={(e) => onChange([startDate, parseDate(e.target.value)])}
                    min={formatDate(startDate || minDate)}
                    max={formatDate(maxDate)}
                />
            </div>
        </div>
    );
}

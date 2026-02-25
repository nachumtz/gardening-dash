import React from 'react';
import { Button } from '../ui';
import { FilterPanel } from '../filters/FilterPanel';
import { FilterState, SalesRow } from '@/types';
import { Download } from 'lucide-react';

interface SidebarProps {
    rawData: SalesRow[];
    filterState: FilterState;
    setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
    onReset: () => void;
    onExportPDF: () => void;
    isExporting: boolean;
}

export function Sidebar({ rawData, filterState, setFilterState, onReset, onExportPDF, isExporting }: SidebarProps) {
    return (
        <aside className="w-[280px] h-screen fixed top-0 right-0 bg-[var(--color-primary-bg)] border-l border-[var(--color-primary-border)] overflow-y-auto flex flex-col scrollbar-thin z-20 shadow-sm">
            <div className="p-6 pb-2">
                <h1 className="text-2xl font-bold flex items-center text-[var(--color-primary)]">
                    <span className="ml-2">🌿</span> Gardening Dash
                </h1>
            </div>

            <div className="flex-1 p-6 pt-4 relative">
                <FilterPanel rawData={rawData} filterState={filterState} setFilterState={setFilterState} />
            </div>

            <div className="p-6 border-t border-[var(--color-primary-border)] mt-auto sticky bottom-0 bg-[var(--color-primary-bg)] z-10 flex flex-col gap-3">
                <Button variant="default" className="w-full font-semibold" onClick={onExportPDF} disabled={isExporting}>
                    <Download className="ml-2 h-4 w-4" />
                    {isExporting ? 'מייצא...' : 'ייצוא ל-PDF'}
                </Button>
                <Button variant="outline" className="w-full bg-white font-semibold" onClick={onReset}>
                    שנה קובץ
                </Button>
            </div>
        </aside>
    );
}

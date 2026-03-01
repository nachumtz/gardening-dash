import React from 'react';
import { Button } from '../ui';
import { FilterPanel } from '../filters/FilterPanel';
import { FilterState, SalesRow } from '@/types';
import { Download, Plus, FileUp, LogOut } from 'lucide-react';
import { authService } from '../../lib/authService';

interface SidebarProps {
    rawData: SalesRow[];
    filterState: FilterState;
    setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
    onExportPDF: () => void;
    isExporting: boolean;
    onAddSale: () => void;
    onImportFile: () => void;
}

export function Sidebar({ rawData, filterState, setFilterState, onExportPDF, isExporting, onAddSale, onImportFile }: SidebarProps) {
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
                <Button variant="default" className="w-full font-semibold" onClick={onAddSale}>
                    <Plus className="ml-2 h-4 w-4" />
                    הוסף מכירה
                </Button>
                <Button variant="outline" className="w-full font-semibold bg-white" onClick={onImportFile}>
                    <FileUp className="ml-2 h-4 w-4" />
                    ייבוא מקובץ
                </Button>
                <Button variant="outline" className="w-full font-semibold bg-white" onClick={onExportPDF} disabled={isExporting}>
                    <Download className="ml-2 h-4 w-4" />
                    {isExporting ? 'מייצא...' : 'ייצוא ל-PDF'}
                </Button>
                <Button variant="outline" className="w-full font-semibold bg-white text-rose-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200" onClick={() => authService.logout()}>
                    <LogOut className="ml-2 h-4 w-4" />
                    התנתק
                </Button>
            </div>
        </aside>
    );
}

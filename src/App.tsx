import React, { useState, useRef } from 'react';
import { SalesRow } from './types';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { FileUploader } from './components/upload/FileUploader';
import { Sidebar } from './components/layout/Sidebar';
import { KPICards } from './components/dashboard/KPICards';
import { ChartsGrid } from './components/dashboard/ChartsGrid';
import { DataPreview } from './components/dashboard/DataPreview';
import { useFilters } from './hooks/useFilters';
import { useKPIs } from './hooks/useKPIs';

export default function App() {
  const [rawData, setRawData] = useState<SalesRow[] | null>(null);

  const { filterState, setFilterState, filteredData } = useFilters(rawData || []);
  const kpis = useKPIs(filteredData);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const exportToPDF = async () => {
    if (!dashboardRef.current) return;
    setIsExporting(true);
    try {
      const canvas = await html2canvas(dashboardRef.current, { scale: 2, useCORS: true, logging: false });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('gardening-dash-export.pdf');
    } catch (e) {
      console.error(e);
      alert('שגיאה בייצוא ל-PDF');
    } finally {
      setIsExporting(false);
    }
  };

  if (!rawData) {
    return (
      <div className="min-h-screen bg-[var(--color-page-bg)] flex flex-col items-center">
        <header className="w-full h-16 bg-[var(--color-primary-bg)] border-b border-[var(--color-primary-border)] flex items-center px-6 shadow-sm">
          <h1 className="text-xl font-bold flex items-center text-[var(--color-primary)]">
            <span className="mr-2">🌿</span> Gardening Dash
          </h1>
        </header>
        <main className="flex-1 w-full max-w-5xl mx-auto p-6 flex flex-col justify-center">
          <FileUploader onLoad={setRawData} />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-page-bg)] flex">
      <Sidebar
        rawData={rawData}
        filterState={filterState}
        setFilterState={setFilterState}
        onReset={() => setRawData(null)}
        onExportPDF={exportToPDF}
        isExporting={isExporting}
      />
      <main className="flex-1 mr-[280px] p-6 lg:p-8 w-full max-w-[calc(100%-280px)]">
        <div className="max-w-7xl mx-auto space-y-8" ref={dashboardRef}>
          <KPICards kpis={kpis} />
          <ChartsGrid data={filteredData} />
          <DataPreview data={filteredData} />
        </div>
      </main>
    </div>
  );
}

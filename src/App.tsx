import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Sidebar } from './components/layout/Sidebar';
import { KPICards } from './components/dashboard/KPICards';
import { ChartsGrid } from './components/dashboard/ChartsGrid';
import { DataPreview } from './components/dashboard/DataPreview';
import { AddSaleForm } from './components/forms/AddSaleForm';
import { FileUploader } from './components/upload/FileUploader';
import { useFilters } from './hooks/useFilters';
import { useKPIs } from './hooks/useKPIs';
import { useFirestoreData } from './hooks/useFirestoreData';
import { useAuth } from './hooks/useAuth';
import Login from './components/auth/Login';

export default function App() {
  const { user } = useAuth();
  const { data: rawData, isLoading, error } = useFirestoreData();

  const { filterState, setFilterState, filteredData } = useFilters(rawData);
  const kpis = useKPIs(filteredData);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showImport, setShowImport] = useState(false);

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

  // Auth Guard
  if (!user) {
    return <Login />;
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--color-page-bg)] flex flex-col items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[var(--color-primary)] border-t-transparent"></div>
        <p className="mt-4 text-[var(--color-text-secondary)]">טוען נתונים מ-Firestore...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-[var(--color-page-bg)] flex flex-col items-center justify-center">
        <p className="text-red-500 text-lg">⚠️ שגיאה בטעינת נתונים</p>
        <p className="text-sm text-[var(--color-text-secondary)] mt-2">{error.message}</p>
      </div>
    );
  }

  // Empty state — offer to import file
  if (rawData.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--color-page-bg)] flex flex-col items-center">
        <header className="w-full h-16 bg-[var(--color-primary-bg)] border-b border-[var(--color-primary-border)] flex items-center px-6 shadow-sm">
          <h1 className="text-xl font-bold flex items-center text-[var(--color-primary)]">
            <span className="mr-2">🌿</span> Gardening Dash
          </h1>
        </header>
        <main className="flex-1 w-full max-w-md mx-auto p-6 flex flex-col justify-center items-center text-center">
          <p className="text-lg text-[var(--color-text-secondary)] mb-6">
            אין נתונים עדיין ב-Firestore.<br />
            ייבא קובץ CSV/Excel כדי להתחיל.
          </p>
          <button
            onClick={() => setShowImport(true)}
            className="px-6 py-3 bg-[var(--color-primary)] text-white rounded-lg font-semibold hover:opacity-90 transition"
          >
            📁 ייבוא נתונים מקובץ
          </button>
          {showImport && <FileUploader onClose={() => setShowImport(false)} />}
        </main>
      </div>
    );
  }

  // Dashboard — data loaded from Firestore
  return (
    <div className="min-h-screen bg-[var(--color-page-bg)] flex">
      <Sidebar
        rawData={rawData}
        filterState={filterState}
        setFilterState={setFilterState}
        onExportPDF={exportToPDF}
        isExporting={isExporting}
        onAddSale={() => setShowAddForm(true)}
        onImportFile={() => setShowImport(true)}
      />
      {showAddForm && <AddSaleForm onClose={() => setShowAddForm(false)} />}
      {showImport && <FileUploader onClose={() => setShowImport(false)} />}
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

import React, { useCallback, useState } from 'react';
import { loadFile } from '@/lib/dataLoader';
import { processData } from '@/lib/dataProcessor';
import { SalesRow } from '@/types';
import { UploadCloud } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FileUploader({ onLoad }: { onLoad: (data: SalesRow[]) => void }) {
    const [isHover, setIsHover] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFile = async (file: File) => {
        setIsLoading(true);
        setError(null);
        try {
            const raw = await loadFile(file);
            const cleaned = processData(raw);
            if (cleaned.length === 0) {
                throw new Error("לא נמצאו נתונים תקינים בקובץ");
            }
            onLoad(cleaned);
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("שגיאה בטעינת הקובץ. ודא שהקובץ כולל את כל העמודות הנדרשות.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const onDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsHover(false);
        const file = e.dataTransfer.files?.[0];
        if (file) handleFile(file);
    }, []);

    const onChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center p-8 flex-1 min-h-[60vh] w-full">
            <div
                className={cn(
                    "w-full max-w-2xl border-2 border-dashed rounded-xl p-12 text-center transition-colors cursor-pointer",
                    isHover ? "border-[var(--color-primary)] bg-[var(--color-primary-bg)]" : "border-[var(--color-primary-border)] bg-transparent hover:bg-black/5"
                )}
                onDragOver={(e) => { e.preventDefault(); setIsHover(true) }}
                onDragLeave={(e) => { e.preventDefault(); setIsHover(false) }}
                onDrop={onDrop}
                onClick={() => document.getElementById('fileUpload')?.click()}
            >
                <UploadCloud className="mx-auto h-16 w-16 text-[var(--color-text-secondary)] mb-4" />
                <h2 className="text-2xl font-semibold mb-2">גרור קובץ CSV או Excel לכאן</h2>
                <p className="text-[var(--color-text-secondary)] mb-4">או לחץ לבחירת קובץ</p>
                <p className="text-sm font-medium">קבצים נתמכים: CSV, XLSX, XLS</p>
                <input
                    id="fileUpload"
                    type="file"
                    className="hidden"
                    accept=".csv,.xlsx,.xls"
                    onChange={onChange}
                />
                {isLoading && <p className="mt-4 text-[var(--color-primary)]">טוען נתונים...</p>}
            </div>
            {error && (
                <div className="mt-6 p-4 bg-red-100/50 text-red-600 rounded-md border border-red-200">
                    {error}
                </div>
            )}
        </div>
    );
}

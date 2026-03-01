import React, { useCallback, useState } from 'react';
import { loadFile } from '@/lib/dataLoader';
import { processData } from '@/lib/dataProcessor';
import { batchAddSales } from '@/lib/firestoreService';
import { UploadCloud, CheckCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui';

interface FileUploaderProps {
    onClose: () => void;
}

export function FileUploader({ onClose }: FileUploaderProps) {
    const [isHover, setIsHover] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [progress, setProgress] = useState<{ current: number; total: number } | null>(null);
    const [success, setSuccess] = useState<number | null>(null);

    const handleFile = async (file: File) => {
        setIsLoading(true);
        setError(null);
        setProgress(null);
        setSuccess(null);
        try {
            const raw = await loadFile(file);
            const cleaned = processData(raw);
            if (cleaned.length === 0) {
                throw new Error("לא נמצאו נתונים תקינים בקובץ");
            }

            setProgress({ current: 0, total: cleaned.length });

            // batchAddSales handles batching internally
            const count = await batchAddSales(cleaned);

            setProgress({ current: count, total: cleaned.length });
            setSuccess(count);
            console.log(`[FileUploader] Imported ${count} rows to Firestore`);

            // Auto-close after 2 seconds
            setTimeout(() => onClose(), 2000);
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
            <div
                className="bg-[var(--color-card-bg)] rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden border border-[var(--color-primary-border)]"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-5 border-b border-[var(--color-primary-border)]">
                    <h2 className="text-lg font-bold text-[var(--color-text)]">📁 ייבוא נתונים מקובץ</h2>
                    <button onClick={onClose} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    {success !== null ? (
                        // Success state
                        <div className="flex flex-col items-center py-8 text-center">
                            <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
                            <h3 className="text-xl font-semibold text-[var(--color-text)] mb-2">ייבוא הושלם!</h3>
                            <p className="text-[var(--color-text-secondary)]">{success} שורות יובאו בהצלחה ל-Firestore</p>
                        </div>
                    ) : (
                        // Upload area
                        <div
                            className={cn(
                                "border-2 border-dashed rounded-xl p-10 text-center transition-colors cursor-pointer",
                                isLoading && "pointer-events-none opacity-60",
                                isHover ? "border-[var(--color-primary)] bg-[var(--color-primary-bg)]" : "border-[var(--color-primary-border)] bg-transparent hover:bg-black/5"
                            )}
                            onDragOver={(e) => { e.preventDefault(); setIsHover(true) }}
                            onDragLeave={(e) => { e.preventDefault(); setIsHover(false) }}
                            onDrop={onDrop}
                            onClick={() => !isLoading && document.getElementById('fileUploadModal')?.click()}
                        >
                            <UploadCloud className="mx-auto h-12 w-12 text-[var(--color-text-secondary)] mb-3" />
                            <h3 className="text-lg font-semibold mb-1">גרור קובץ CSV או Excel לכאן</h3>
                            <p className="text-sm text-[var(--color-text-secondary)] mb-2">או לחץ לבחירת קובץ</p>
                            <p className="text-xs font-medium text-[var(--color-text-secondary)]">קבצים נתמכים: CSV, XLSX, XLS</p>
                            <input
                                id="fileUploadModal"
                                type="file"
                                className="hidden"
                                accept=".csv,.xlsx,.xls"
                                onChange={onChange}
                            />
                        </div>
                    )}

                    {/* Progress */}
                    {isLoading && progress && (
                        <div className="mt-4">
                            <div className="flex justify-between text-sm text-[var(--color-text-secondary)] mb-1">
                                <span>מעלה נתונים...</span>
                                <span>{progress.current}/{progress.total}</span>
                            </div>
                            <div className="w-full h-2 bg-[var(--color-primary-border)] rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-[var(--color-primary)] rounded-full transition-all duration-300"
                                    style={{ width: `${Math.max(5, (progress.current / progress.total) * 100)}%` }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Error */}
                    {error && (
                        <div className="mt-4 p-3 bg-red-100/50 text-red-600 rounded-lg border border-red-200 text-sm">
                            {error}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-5 border-t border-[var(--color-primary-border)] flex justify-end">
                    <Button variant="outline" onClick={onClose}>סגור</Button>
                </div>
            </div>
        </div>
    );
}

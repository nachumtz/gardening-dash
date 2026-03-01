import React, { useState } from 'react';
import { SalesRow } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui';
import { ChevronDown, ChevronUp, Pencil, Trash2 } from 'lucide-react';
import { deleteSale } from '../../lib/firestoreService';
import { EditSaleModal } from '../forms/EditSaleModal';

export function DataPreview({ data }: { data: SalesRow[] }) {
    const [open, setOpen] = useState(false);
    const [editingRow, setEditingRow] = useState<SalesRow | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const rows = data.slice(0, 100);

    const formatDate = (d: Date) => d.toLocaleDateString('he-IL');

    const handleDelete = async (id: string) => {
        try {
            await deleteSale(id);
            console.log('[DataPreview] Deleted sale:', id);
            setDeletingId(null);
        } catch (err) {
            console.error('[DataPreview] Delete error:', err);
            alert('שגיאה במחיקת השורה');
            setDeletingId(null);
        }
    };

    return (
        <>
            <div className="mt-6 border border-[var(--color-primary-border)] rounded-xl bg-[var(--color-card-bg)] overflow-hidden">
                <div
                    className="p-4 flex items-center justify-between cursor-pointer hover:bg-black/5"
                    onClick={() => setOpen(!open)}
                >
                    <h3 className="font-medium">צפה בנתונים הגולמיים ({data.length} שורות)</h3>
                    {open ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </div>

                {open && (
                    <div className="p-4 border-t border-[var(--color-primary-border)] overflow-auto max-h-[500px]">
                        <p className="text-xs text-[var(--color-text-secondary)] mb-4">מציג עד 100 שורות מתוך {data.length}</p>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>תאריך</TableHead>
                                    <TableHead>קטגוריה</TableHead>
                                    <TableHead>מוצר</TableHead>
                                    <TableHead>סוכן מכירות</TableHead>
                                    <TableHead>אמצעי תשלום</TableHead>
                                    <TableHead>סכום</TableHead>
                                    <TableHead>כמות</TableHead>
                                    <TableHead>פעולות</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {rows.map((row) => (
                                    <TableRow key={row.id || Math.random()}>
                                        <TableCell>{formatDate(row.Date)}</TableCell>
                                        <TableCell>{row.Category}</TableCell>
                                        <TableCell>{row.Product}</TableCell>
                                        <TableCell>{row['Sales Agent']}</TableCell>
                                        <TableCell>{row['Payment Method']}</TableCell>
                                        <TableCell>₪{row['Total Amount'].toLocaleString()}</TableCell>
                                        <TableCell>{row.Quantity}</TableCell>
                                        <TableCell>
                                            <div className="flex gap-1">
                                                <button
                                                    onClick={() => setEditingRow(row)}
                                                    className="p-1.5 rounded-md hover:bg-blue-50 text-blue-500 transition"
                                                    title="עריכה"
                                                >
                                                    <Pencil className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => row.id && setDeletingId(row.id)}
                                                    className="p-1.5 rounded-md hover:bg-red-50 text-red-500 transition"
                                                    title="מחיקה"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </div>

            {/* Edit Modal */}
            {editingRow && (
                <EditSaleModal sale={editingRow} onClose={() => setEditingRow(null)} />
            )}

            {/* Delete Confirm Dialog */}
            {deletingId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setDeletingId(null)}>
                    <div
                        className="bg-[var(--color-card-bg)] rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-6 border border-[var(--color-primary-border)]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3 className="text-lg font-bold text-[var(--color-text)] mb-2">🗑️ אישור מחיקה</h3>
                        <p className="text-[var(--color-text-secondary)] mb-6">האם אתה בטוח שברצונך למחוק שורה זו? פעולה זו אינה ניתנת לביטול.</p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => handleDelete(deletingId)}
                                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition"
                            >
                                🗑️ מחק
                            </button>
                            <button
                                onClick={() => setDeletingId(null)}
                                className="px-4 py-2 border border-[var(--color-primary-border)] rounded-lg font-semibold hover:bg-black/5 transition"
                            >
                                ביטול
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

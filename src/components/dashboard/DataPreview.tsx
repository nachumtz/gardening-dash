import React, { useState } from 'react';
import { SalesRow } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function DataPreview({ data }: { data: SalesRow[] }) {
    const [open, setOpen] = useState(false);
    const rows = data.slice(0, 100);

    const formatDate = (d: Date) => d.toLocaleDateString('he-IL');

    return (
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
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {rows.map((row, i) => (
                                <TableRow key={i}>
                                    <TableCell>{formatDate(row.Date)}</TableCell>
                                    <TableCell>{row.Category}</TableCell>
                                    <TableCell>{row.Product}</TableCell>
                                    <TableCell>{row['Sales Agent']}</TableCell>
                                    <TableCell>{row['Payment Method']}</TableCell>
                                    <TableCell>₪{row['Total Amount'].toLocaleString()}</TableCell>
                                    <TableCell>{row.Quantity}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </div>
    );
}

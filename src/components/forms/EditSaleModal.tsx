import React, { useState } from 'react';
import { Button } from '../ui';
import { updateSale } from '../../lib/firestoreService';
import type { SalesRow } from '../../types';
import { X } from 'lucide-react';

const CATEGORIES = ['Garden', 'Decor', 'Tools'];
const AGENTS = ['John Doe', 'Jane Smith', 'Mike Ross'];
const PAYMENT_METHODS = ['Credit Card', 'PayPal', 'Cash'];

interface EditSaleModalProps {
    sale: SalesRow;
    onClose: () => void;
}

export function EditSaleModal({ sale, onClose }: EditSaleModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        date: sale.Date instanceof Date
            ? sale.Date.toISOString().split('T')[0]
            : new Date(sale.Date).toISOString().split('T')[0],
        category: sale.Category,
        product: sale.Product,
        agent: sale['Sales Agent'],
        payment: sale['Payment Method'],
        amount: String(sale['Total Amount']),
        quantity: String(sale.Quantity),
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!sale.id || !formData.product || !formData.amount) return;

        setIsSubmitting(true);
        try {
            await updateSale(sale.id, {
                Date: new Date(formData.date),
                Category: formData.category,
                Product: formData.product,
                'Sales Agent': formData.agent,
                'Payment Method': formData.payment,
                'Total Amount': parseFloat(formData.amount),
                Quantity: parseInt(formData.quantity, 10),
            });
            console.log('[EditSaleModal] Sale updated successfully');
            onClose();
        } catch (err) {
            console.error('[EditSaleModal] Error:', err);
            alert('שגיאה בעדכון השורה');
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputClass =
        'w-full px-3 py-2 rounded-lg border border-[var(--color-primary-border)] bg-white text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent';
    const labelClass = 'block text-sm font-medium text-[var(--color-text-secondary)] mb-1';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
            <div
                className="bg-[var(--color-card-bg)] rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden border border-[var(--color-primary-border)]"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between p-5 border-b border-[var(--color-primary-border)]">
                    <h2 className="text-lg font-bold text-[var(--color-text)]">✏️ עריכת שורה</h2>
                    <button onClick={onClose} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-5 space-y-4">
                    <div>
                        <label className={labelClass}>תאריך</label>
                        <input type="date" className={inputClass} value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
                    </div>

                    <div>
                        <label className={labelClass}>קטגוריה</label>
                        <select className={inputClass} value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
                            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className={labelClass}>מוצר</label>
                        <input type="text" className={inputClass} value={formData.product} onChange={(e) => setFormData({ ...formData, product: e.target.value })} required />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className={labelClass}>סוכן מכירות</label>
                            <select className={inputClass} value={formData.agent} onChange={(e) => setFormData({ ...formData, agent: e.target.value })}>
                                {AGENTS.map((a) => <option key={a} value={a}>{a}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className={labelClass}>אמצעי תשלום</label>
                            <select className={inputClass} value={formData.payment} onChange={(e) => setFormData({ ...formData, payment: e.target.value })}>
                                {PAYMENT_METHODS.map((p) => <option key={p} value={p}>{p}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className={labelClass}>סכום (₪)</label>
                            <input type="number" step="0.01" min="0" className={inputClass} value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} required />
                        </div>
                        <div>
                            <label className={labelClass}>כמות</label>
                            <input type="number" min="1" className={inputClass} value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} required />
                        </div>
                    </div>

                    <div className="pt-2 flex gap-3">
                        <Button type="submit" variant="default" className="flex-1 font-semibold" disabled={isSubmitting}>
                            {isSubmitting ? '⏳ שומר...' : '✅ שמור שינויים'}
                        </Button>
                        <Button type="button" variant="outline" className="font-semibold" onClick={onClose}>
                            ביטול
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

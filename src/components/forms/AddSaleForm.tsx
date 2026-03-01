import React, { useState } from 'react';
import { Button } from '../ui';
import { addSale } from '../../lib/firestoreService';
import { X } from 'lucide-react';

const CATEGORIES = ['Garden', 'Decor', 'Tools'];
const AGENTS = ['John Doe', 'Jane Smith', 'Mike Ross'];
const PAYMENT_METHODS = ['Credit Card', 'PayPal', 'Cash'];

interface AddSaleFormProps {
    onClose: () => void;
}

export function AddSaleForm({ onClose }: AddSaleFormProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        category: CATEGORIES[0],
        product: '',
        agent: AGENTS[0],
        payment: PAYMENT_METHODS[0],
        amount: '',
        quantity: '1',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.product || !formData.amount) return;

        setIsSubmitting(true);
        try {
            await addSale({
                Date: new Date(formData.date),
                Category: formData.category,
                Product: formData.product,
                'Sales Agent': formData.agent,
                'Payment Method': formData.payment,
                'Total Amount': parseFloat(formData.amount),
                Quantity: parseInt(formData.quantity, 10),
            });
            console.log('[AddSaleForm] Sale added successfully');
            onClose();
        } catch (err) {
            console.error('[AddSaleForm] Error:', err);
            alert('שגיאה בהוספת השורה');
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
                {/* Header */}
                <div className="flex items-center justify-between p-5 border-b border-[var(--color-primary-border)]">
                    <h2 className="text-lg font-bold text-[var(--color-text)]">➕ הוספת שורת מכירה</h2>
                    <button onClick={onClose} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-5 space-y-4">
                    {/* Date */}
                    <div>
                        <label className={labelClass}>תאריך</label>
                        <input
                            type="date"
                            className={inputClass}
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            required
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label className={labelClass}>קטגוריה</label>
                        <select
                            className={inputClass}
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                            {CATEGORIES.map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>

                    {/* Product */}
                    <div>
                        <label className={labelClass}>מוצר</label>
                        <input
                            type="text"
                            className={inputClass}
                            placeholder="שם המוצר"
                            value={formData.product}
                            onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                            required
                        />
                    </div>

                    {/* Agent + Payment — side by side */}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className={labelClass}>סוכן מכירות</label>
                            <select
                                className={inputClass}
                                value={formData.agent}
                                onChange={(e) => setFormData({ ...formData, agent: e.target.value })}
                            >
                                {AGENTS.map((a) => (
                                    <option key={a} value={a}>{a}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className={labelClass}>אמצעי תשלום</label>
                            <select
                                className={inputClass}
                                value={formData.payment}
                                onChange={(e) => setFormData({ ...formData, payment: e.target.value })}
                            >
                                {PAYMENT_METHODS.map((p) => (
                                    <option key={p} value={p}>{p}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Amount + Quantity — side by side */}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className={labelClass}>סכום (₪)</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                className={inputClass}
                                placeholder="0.00"
                                value={formData.amount}
                                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className={labelClass}>כמות</label>
                            <input
                                type="number"
                                min="1"
                                className={inputClass}
                                value={formData.quantity}
                                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="pt-2 flex gap-3">
                        <Button type="submit" variant="default" className="flex-1 font-semibold" disabled={isSubmitting}>
                            {isSubmitting ? '⏳ שומר...' : '✅ הוסף מכירה'}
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

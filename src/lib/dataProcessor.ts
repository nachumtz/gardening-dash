import { SalesRow } from '../types';
import { COLUMNS } from './schema';

export function processData(raw: Record<string, string>[]): SalesRow[] {
    if (raw.length === 0) return [];

    const requiredCols = Object.values(COLUMNS);
    const firstRowKeys = Object.keys(raw[0]);

    const missingCols = requiredCols.filter(col => !firstRowKeys.includes(col));
    if (missingCols.length > 0) {
        throw new Error(`עמודות חסרות: ${missingCols.join(', ')}`);
    }

    const cleaned: SalesRow[] = [];

    for (const row of raw) {
        const rawDate = row[COLUMNS.DATE];
        const date = new Date(rawDate);
        if (isNaN(date.getTime())) continue;

        const rawTotalAmount = row[COLUMNS.TOTAL_AMOUNT];
        // Strip currency symbols and whitespace
        const cleanAmount = String(rawTotalAmount || '').replace(/[₪$,]/g, '').trim();
        const totalAmount = parseFloat(cleanAmount);

        if (isNaN(totalAmount) || totalAmount <= 0) continue;

        const rawQuantity = row[COLUMNS.QUANTITY];
        const quantity = parseInt(String(rawQuantity || ''), 10);
        if (isNaN(quantity)) continue;

        cleaned.push({
            Date: date,
            Category: String(row[COLUMNS.CATEGORY] || 'Other'),
            Product: String(row[COLUMNS.PRODUCT] || 'Unknown'),
            'Sales Agent': String(row[COLUMNS.SALES_AGENT] || 'Unknown'),
            'Payment Method': String(row[COLUMNS.PAYMENT_METHOD] || 'Unknown'),
            'Total Amount': totalAmount,
            Quantity: quantity,
        });
    }

    return cleaned;
}

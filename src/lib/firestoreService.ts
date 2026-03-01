import {
    collection,
    onSnapshot,
    addDoc,
    setDoc,
    deleteDoc,
    doc,
    writeBatch,
    query,
    orderBy,
    Timestamp,
    type Unsubscribe
} from 'firebase/firestore';
import { db } from './firebase';
import type { SalesRow } from '../types';

const COLLECTION = 'sales';

/**
 * Convert Firestore document data to SalesRow
 */
function docToSalesRow(docId: string, data: Record<string, unknown>): SalesRow {
    return {
        id: docId,
        Date: data.Date instanceof Timestamp ? data.Date.toDate() : new Date(data.Date as string),
        Category: data.Category as string,
        Product: data.Product as string,
        'Sales Agent': data['Sales Agent'] as string,
        'Payment Method': data['Payment Method'] as string,
        'Total Amount': data['Total Amount'] as number,
        Quantity: data.Quantity as number,
    };
}

/**
 * Convert SalesRow to Firestore-compatible data (Date → Timestamp)
 */
function salesToDoc(row: Omit<SalesRow, 'id'>): Record<string, unknown> {
    return {
        Date: Timestamp.fromDate(row.Date instanceof Date ? row.Date : new Date(row.Date)),
        Category: row.Category,
        Product: row.Product,
        'Sales Agent': row['Sales Agent'],
        'Payment Method': row['Payment Method'],
        'Total Amount': row['Total Amount'],
        Quantity: row.Quantity,
    };
}

/**
 * Subscribe to real-time sales data updates.
 * Returns an unsubscribe function for cleanup.
 */
export function subscribeSales(
    onData: (rows: SalesRow[]) => void,
    onError: (error: Error) => void
): Unsubscribe {
    const q = query(collection(db, COLLECTION), orderBy('Date', 'desc'));

    return onSnapshot(q, (snapshot) => {
        const rows: SalesRow[] = snapshot.docs.map((doc) =>
            docToSalesRow(doc.id, doc.data())
        );
        console.log(`[Firestore] Received ${rows.length} sales documents`);
        onData(rows);
    }, (error) => {
        console.error('[Firestore] Subscribe error:', error);
        onError(error);
    });
}

/**
 * Add a single sale document to Firestore.
 */
export async function addSale(row: Omit<SalesRow, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, COLLECTION), salesToDoc(row));
    console.log('[Firestore] Added sale:', docRef.id);
    return docRef.id;
}

/**
 * Update an existing sale document.
 */
export async function updateSale(id: string, data: Partial<Omit<SalesRow, 'id'>>): Promise<void> {
    const updateData: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(data)) {
        if (key === 'Date' && value != null) {
            updateData[key] = Timestamp.fromDate(value instanceof Date ? value : new Date(value as string));
        } else {
            updateData[key] = value;
        }
    }
    await setDoc(doc(db, COLLECTION, id), updateData, { merge: true });
    console.log('[Firestore] Updated sale:', id);
}

/**
 * Delete a sale document.
 */
export async function deleteSale(id: string): Promise<void> {
    await deleteDoc(doc(db, COLLECTION, id));
    console.log('[Firestore] Deleted sale:', id);
}

/**
 * Batch-add multiple sales (splits into batches of 500 — Firestore limit).
 */
export async function batchAddSales(rows: Omit<SalesRow, 'id'>[]): Promise<number> {
    const BATCH_SIZE = 500;
    let totalAdded = 0;

    for (let i = 0; i < rows.length; i += BATCH_SIZE) {
        const chunk = rows.slice(i, i + BATCH_SIZE);
        const batch = writeBatch(db);

        for (const row of chunk) {
            const docRef = doc(collection(db, COLLECTION));
            batch.set(docRef, salesToDoc(row));
        }

        await batch.commit();
        totalAdded += chunk.length;
        console.log(`[Firestore] Batch committed: ${totalAdded}/${rows.length}`);
    }

    return totalAdded;
}

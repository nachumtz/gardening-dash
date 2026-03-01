import { useState, useEffect } from 'react';
import { subscribeSales } from '../lib/firestoreService';
import type { SalesRow } from '../types';

interface UseFirestoreDataReturn {
    data: SalesRow[];
    isLoading: boolean;
    error: Error | null;
}

/**
 * React hook that subscribes to Firestore sales data in real-time.
 * Automatically cleans up the listener on unmount.
 */
export function useFirestoreData(): UseFirestoreDataReturn {
    const [data, setData] = useState<SalesRow[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        console.log('[useFirestoreData] Subscribing to Firestore...');

        const unsubscribe = subscribeSales(
            (rows) => {
                setData(rows);
                setIsLoading(false);
                setError(null);
            },
            (err) => {
                setError(err);
                setIsLoading(false);
            }
        );

        return () => {
            console.log('[useFirestoreData] Unsubscribing from Firestore');
            unsubscribe();
        };
    }, []);

    return { data, isLoading, error };
}

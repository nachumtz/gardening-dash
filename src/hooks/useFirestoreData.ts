import { useState, useEffect } from 'react';
import { subscribeSales } from '../lib/firestoreService';
import type { SalesRow } from '../types';
import { useAuth } from './useAuth';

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
    const { user } = useAuth();
    const [data, setData] = useState<SalesRow[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        if (!user) {
            setData([]);
            setIsLoading(false);
            return;
        }

        console.log('[useFirestoreData] Subscribing to Firestore...');
        setIsLoading(true);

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
    }, [user]);

    return { data, isLoading, error };
}

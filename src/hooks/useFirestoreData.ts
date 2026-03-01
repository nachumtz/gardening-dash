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
    const { user, appUser } = useAuth();
    const [data, setData] = useState<SalesRow[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        // Wait until we have both the Auth user and their Firestore profile
        if (!user || !appUser) {
            setData([]);
            setIsLoading(false);
            return;
        }

        // If the user is neither approved nor an admin, do not subscribe (preventing permission error)
        if (appUser.status !== 'approved' && appUser.role !== 'admin') {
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
    }, [user, appUser]);

    return { data, isLoading, error };
}

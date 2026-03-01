import { createContext, useContext, useEffect, useState, useRef, ReactNode } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { AppUser } from '../types';

const ADMIN_EMAIL = 'nachum.tzur@gmail.com';

interface AuthContextType {
    user: User | null;
    appUser: AppUser | null;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    appUser: null,
    loading: true
});

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [appUser, setAppUser] = useState<AppUser | null>(null);
    const [loading, setLoading] = useState(true);
    const provisionedRef = useRef<Set<string>>(new Set());

    useEffect(() => {
        const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
            setUser(firebaseUser);

            if (firebaseUser) {
                const userRef = doc(db, 'users', firebaseUser.uid);

                // Auto-provision: if no doc exists yet, create one
                const ensureDocExists = async () => {
                    if (provisionedRef.current.has(firebaseUser.uid)) return;
                    provisionedRef.current.add(firebaseUser.uid);

                    const snap = await getDoc(userRef);
                    if (!snap.exists()) {
                        const isAdmin = firebaseUser.email === ADMIN_EMAIL;
                        await setDoc(userRef, {
                            uid: firebaseUser.uid,
                            email: firebaseUser.email,
                            role: isAdmin ? 'admin' : 'user',
                            status: isAdmin ? 'approved' : 'pending',
                            createdAt: new Date().toISOString()
                        });
                        console.log(`[useAuth] Auto-created user doc for ${firebaseUser.email} (${isAdmin ? 'admin' : 'user'})`);
                    }
                };

                ensureDocExists();

                // Subscribe to user document in Firestore
                const unsubscribeDoc = onSnapshot(userRef, (docSnap) => {
                    if (docSnap.exists()) {
                        setAppUser(docSnap.data() as AppUser);
                    } else {
                        setAppUser(null);
                    }
                    setLoading(false);
                });

                return () => unsubscribeDoc();
            } else {
                setAppUser(null);
                setLoading(false);
            }
        });

        return () => unsubscribeAuth();
    }, []);

    return (
        <AuthContext.Provider value={{ user, appUser, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);

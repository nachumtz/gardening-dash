import {
    signInWithEmailAndPassword,
    signOut,
    createUserWithEmailAndPassword
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

export const authService = {
    /**
     * Log in a user with email and password
     */
    login: async (email: string, password: string) => {
        return signInWithEmailAndPassword(auth, email, password);
    },

    /**
     * Register a new user with email and password,
     * and initialize their Firestore user document as 'pending'.
     */
    register: async (email: string, password: string) => {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Create user document in Firestore
        const userRef = doc(db, 'users', user.uid);
        await setDoc(userRef, {
            uid: user.uid,
            email: user.email,
            role: email === 'nachum.tzur@gmail.com' ? 'admin' : 'user',
            status: 'pending',
            createdAt: new Date().toISOString()
        });

        return userCredential;
    },

    /**
     * Log out the current user
     */
    logout: async () => {
        return signOut(auth);
    }
};

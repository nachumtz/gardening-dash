import {
    signInWithEmailAndPassword,
    signOut,
    createUserWithEmailAndPassword
} from 'firebase/auth';
import { auth } from './firebase';

export const authService = {
    /**
     * Log in a user with email and password
     */
    login: async (email: string, password: string) => {
        return signInWithEmailAndPassword(auth, email, password);
    },

    /**
     * Register a new user with email and password
     */
    register: async (email: string, password: string) => {
        return createUserWithEmailAndPassword(auth, email, password);
    },

    /**
     * Log out the current user
     */
    logout: async () => {
        return signOut(auth);
    }
};

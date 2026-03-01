import React, { useEffect, useState } from 'react';
import { collection, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { AppUser } from '../../types';
import { Shield, ShieldAlert, CheckCircle2, XCircle, Clock } from 'lucide-react';

export function AdminPanel() {
    const [users, setUsers] = useState<AppUser[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const usersRef = collection(db, 'users');
        const unsubscribe = onSnapshot(usersRef, (snapshot) => {
            const usersData: AppUser[] = [];
            snapshot.forEach((doc) => {
                usersData.push(doc.data() as AppUser);
            });
            // Sort: pending first, then by date descending
            usersData.sort((a, b) => {
                if (a.status === 'pending' && b.status !== 'pending') return -1;
                if (a.status !== 'pending' && b.status === 'pending') return 1;
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            });
            setUsers(usersData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const handleUpdateStatus = async (uid: string, newStatus: 'approved' | 'rejected') => {
        try {
            const userRef = doc(db, 'users', uid);
            await updateDoc(userRef, { status: newStatus });
        } catch (error) {
            console.error('Error updating user status:', error);
            alert('שגיאה בעדכון סטטוס משתמש');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-4 border-indigo-500 border-t-transparent"></div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden" dir="rtl">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                <h2 className="text-xl font-bold flex items-center text-slate-800">
                    <Shield className="ml-2 h-6 w-6 text-indigo-500" />
                    ניהול הרשאות משתמשים
                </h2>
                <div className="text-sm text-slate-500 font-medium">
                    סה"כ משתמשים: {users.length}
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-right text-sm">
                    <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                        <tr>
                            <th className="px-6 py-4 font-semibold">אימייל</th>
                            <th className="px-6 py-4 font-semibold">תפקיד</th>
                            <th className="px-6 py-4 font-semibold">תאריך הרשמה</th>
                            <th className="px-6 py-4 font-semibold">סטטוס</th>
                            <th className="px-6 py-4 font-semibold text-center">פעולות</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {users.map((u) => (
                            <tr key={u.uid} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-medium text-slate-800" dir="ltr">{u.email}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${u.role === 'admin' ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-100 text-slate-800'
                                        }`}>
                                        {u.role === 'admin' && <ShieldAlert className="ml-1 h-3 w-3" />}
                                        {u.role === 'admin' ? 'מנהל' : 'משתמש'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-500" dir="ltr">
                                    {new Date(u.createdAt).toLocaleDateString('he-IL', {
                                        year: 'numeric', month: '2-digit', day: '2-digit',
                                        hour: '2-digit', minute: '2-digit'
                                    })}
                                </td>
                                <td className="px-6 py-4">
                                    {u.status === 'pending' && (
                                        <span className="inline-flex items-center text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full text-xs font-medium border border-amber-200">
                                            <Clock className="ml-1.5 h-3.5 w-3.5" />
                                            ממתין
                                        </span>
                                    )}
                                    {u.status === 'approved' && (
                                        <span className="inline-flex items-center text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full text-xs font-medium border border-emerald-200">
                                            <CheckCircle2 className="ml-1.5 h-3.5 w-3.5" />
                                            מאושר
                                        </span>
                                    )}
                                    {u.status === 'rejected' && (
                                        <span className="inline-flex items-center text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full text-xs font-medium border border-rose-200">
                                            <XCircle className="ml-1.5 h-3.5 w-3.5" />
                                            חסום
                                        </span>
                                    )}
                                </td>
                                <td className="px-6 py-4 flex justify-center gap-2">
                                    {u.role !== 'admin' && ( // Don't let admins block admins easily
                                        <>
                                            <button
                                                onClick={() => handleUpdateStatus(u.uid, 'approved')}
                                                disabled={u.status === 'approved'}
                                                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${u.status === 'approved'
                                                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                                        : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                                                    }`}
                                            >
                                                אשר חיבור
                                            </button>
                                            <button
                                                onClick={() => handleUpdateStatus(u.uid, 'rejected')}
                                                disabled={u.status === 'rejected'}
                                                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${u.status === 'rejected'
                                                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                                        : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                                                    }`}
                                            >
                                                חסום גישה
                                            </button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {users.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                                    לא נמצאו משתמשים במערכת
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

import React, { useState } from 'react';
import { authService } from '../../lib/authService';
import { Mail, Lock, UserPlus, AlertCircle, ArrowRight } from 'lucide-react';

export default function Register({ onSwitchToLogin }: { onSwitchToLogin: () => void }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('הסיסמאות אינן תואמות');
            return;
        }

        if (password.length < 6) {
            setError('הסיסמה חייבת להכיל לפחות 6 תווים');
            return;
        }

        setLoading(true);

        try {
            await authService.register(email, password);
            // Registration successful - auth state connected to Firestore listener 
            // will automatically trigger the App to handle the 'pending' state.
        } catch (err: any) {
            console.error('Registration error:', err);
            if (err.code === 'auth/email-already-in-use') {
                setError('כתובת אימייל זו כבר רשומה במערכת.');
            } else if (err.code === 'auth/invalid-email') {
                setError('כתובת אימייל לא חוקית.');
            } else {
                setError('שגיאה בתהליך ההרשמה. נסה שוב מאוחר יותר.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <div className="bg-slate-800 rounded-xl shadow-xl w-full max-w-md overflow-hidden border border-slate-700">
                <div className="p-6 bg-slate-800/50 border-b border-slate-700 text-center">
                    <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <UserPlus className="h-8 w-8 text-blue-500" />
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Gardening Dash</h2>
                    <p className="text-slate-400">צור משתמש חדש להצטרפות למערכת הניהול</p>
                </div>

                <div className="p-8">
                    {error && (
                        <div className="bg-rose-500/10 border border-rose-500/50 text-rose-500 rounded-lg p-4 flex items-start space-x-3 mb-6 rtl:space-x-reverse" dir="rtl">
                            <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                            <p className="text-sm">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5" dir="rtl">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">אימייל</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 right-0 pl-3 pr-3 border-l border-slate-600 flex items-center pointer-events-none text-slate-400">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="bg-slate-900 text-white block w-full pr-12 rounded-lg border border-slate-600 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors py-2.5"
                                    placeholder="user@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">סיסמה</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 right-0 pl-3 pr-3 border-l border-slate-600 flex items-center pointer-events-none text-slate-400">
                                    <Lock className="h-5 w-5" />
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="bg-slate-900 text-white block w-full pr-12 rounded-lg border border-slate-600 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors py-2.5"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">אימות סיסמה</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 right-0 pl-3 pr-3 border-l border-slate-600 flex items-center pointer-events-none text-slate-400">
                                    <Lock className="h-5 w-5" />
                                </div>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="bg-slate-900 text-white block w-full pr-12 rounded-lg border border-slate-600 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors py-2.5"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2.5 px-4 rounded-lg shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-800 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                        >
                            {loading ? 'יוצר משתמש...' : 'הירשם'}
                        </button>
                    </form>

                    <div className="mt-6 text-center text-sm font-medium text-slate-400 border-t border-slate-700 pt-6">
                        <p>כבר יש לך חשבון?</p>
                        <button
                            onClick={onSwitchToLogin}
                            className="text-blue-400 hover:text-blue-300 hover:underline flex items-center justify-center gap-1 mx-auto mt-2 transition-colors"
                        >
                            <ArrowRight className="h-4 w-4" /> חזור להתחברות
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

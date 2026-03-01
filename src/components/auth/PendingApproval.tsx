import React, { useState } from 'react';
import { Clock, LogOut } from 'lucide-react';
import { authService } from '../../lib/authService';

export default function PendingApproval() {
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleLogout = async () => {
        setIsLoggingOut(true);
        try {
            await authService.logout();
        } catch (error) {
            console.error("Error logging out", error);
            setIsLoggingOut(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <div className="bg-slate-800 rounded-xl shadow-xl w-full max-w-md overflow-hidden border border-slate-700 p-8 text-center" dir="rtl">
                <div className="w-20 h-20 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Clock className="h-10 w-10 text-amber-500 animate-pulse" />
                </div>

                <h2 className="text-2xl font-bold text-white mb-2">החשבון ממתין לאישור</h2>

                <p className="text-slate-300 mb-8 leading-relaxed">
                    תודה שנרשמת למערכת Gardening Dash.
                    <br />החשבון שלך נוצר בהצלחה ונמצא כרגע בהמתנה לאישור מנהל המערכת.
                    לאחר האישור, פרטי ההתחברות שלך יאפשרו לך לגשת ללוח המחוונים.
                </p>

                <div className="flex flex-col gap-3">
                    <button
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="flex items-center justify-center gap-2 w-full bg-slate-700 hover:bg-slate-600 text-white font-medium py-2.5 px-4 rounded-lg transition-colors focus:ring-2 focus:ring-slate-500 disabled:opacity-50"
                    >
                        <LogOut className="h-5 w-5" />
                        {isLoggingOut ? 'מתנתק...' : 'התנתק וחזור למסך הראשי'}
                    </button>
                </div>
            </div>
        </div>
    );
}

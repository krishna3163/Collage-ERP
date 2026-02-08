
import React, { useState } from 'react';
import { Lock, Eye, EyeOff, ShieldCheck } from 'lucide-react';

const SecurityPage: React.FC = () => {
  const [success, setSuccess] = useState(false);

  if (success) {
    return (
      <div className="max-w-md mx-auto py-20 text-center space-y-6">
        <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
          <ShieldCheck className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-black">Password Updated</h2>
        <p className="text-slate-500">Your security settings have been updated. You will be prompted to use your new password next time you login.</p>
        <button onClick={() => setSuccess(false)} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold">Done</button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <h2 className="text-2xl font-bold mb-10">Change Password</h2>
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setSuccess(true); }}>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Current Password</label>
            <input type="password" required className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-indigo-500 transition-all" />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">New Password</label>
            <input type="password" required className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-indigo-500 transition-all" />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Confirm New Password</label>
            <input type="password" required className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-indigo-500 transition-all" />
          </div>
          <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default SecurityPage;

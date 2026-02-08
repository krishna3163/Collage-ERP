
import React from 'react';
import { MOCK_FEES } from '../constants';
import { CreditCard, History, AlertCircle, CheckCircle2, ArrowUpRight } from 'lucide-react';

const FeePage: React.FC = () => {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Main Card */}
        <div className="flex-1 bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-12">
              <CreditCard className="w-10 h-10 text-indigo-400" />
              <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                MOCK_FEES.status === 'Paid' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
              }`}>
                {MOCK_FEES.status}
              </span>
            </div>
            <p className="text-indigo-200/60 font-medium uppercase tracking-widest text-xs mb-2">Total Due Balance</p>
            <h2 className="text-5xl font-extrabold mb-10 tracking-tight">${MOCK_FEES.dueAmount.toLocaleString()}</h2>
            
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <p className="text-indigo-200/60 text-xs font-medium uppercase mb-1">Total Amount</p>
                <p className="text-lg font-bold">${MOCK_FEES.totalAmount.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-indigo-200/60 text-xs font-medium uppercase mb-1">Amount Paid</p>
                <p className="text-lg font-bold">${MOCK_FEES.paidAmount.toLocaleString()}</p>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        </div>

        {/* Action Column */}
        <div className="w-full md:w-80 space-y-4">
          <button className="w-full py-6 bg-indigo-600 text-white rounded-[2rem] font-bold text-lg shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 active:scale-95 transition-all">
            Make Payment
          </button>
          <button className="w-full py-6 bg-white border border-slate-200 text-slate-800 rounded-[2rem] font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
            Download Invoice
            <ArrowUpRight className="w-5 h-5" />
          </button>
          <div className="p-6 bg-amber-50 rounded-[2rem] border border-amber-100">
            <div className="flex items-center gap-3 text-amber-700 font-bold mb-2">
              <AlertCircle className="w-5 h-5" />
              <span>Next Due Date</span>
            </div>
            <p className="text-sm text-amber-600">Please settle the remaining balance by April 30th to avoid late fees.</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-slate-100 rounded-2xl">
            <History className="w-6 h-6 text-slate-600" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Payment History</h3>
        </div>
        
        <div className="space-y-4">
          {[
            { id: '#TR-8821', date: 'March 15, 2024', amount: 50000, method: 'Bank Transfer', status: 'Success' },
            { id: '#TR-7612', date: 'Feb 02, 2024', amount: 45000, method: 'Credit Card', status: 'Success' },
            { id: '#TR-4421', date: 'Jan 10, 2024', amount: 15000, method: 'UPI', status: 'Success' },
          ].map((tx, idx) => (
            <div key={idx} className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-transparent hover:border-slate-200 transition-all">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-2xl text-emerald-600 shadow-sm">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">{tx.id}</p>
                  <p className="text-xs text-slate-500 font-medium">{tx.date} • {tx.method}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-slate-900">${tx.amount.toLocaleString()}</p>
                <p className="text-xs font-bold text-emerald-600 uppercase tracking-wide">{tx.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeePage;

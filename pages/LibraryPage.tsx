
import React from 'react';
import { MOCK_LIBRARY } from '../constants';
import { Book, Clock, AlertTriangle } from 'lucide-react';

const LibraryPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-slate-500 text-sm font-bold uppercase mb-4">Books Borrowed</h3>
          <p className="text-4xl font-black text-slate-900">2</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-slate-500 text-sm font-bold uppercase mb-4">Total Fines</h3>
          <p className="text-4xl font-black text-rose-600">$0.00</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-slate-500 text-sm font-bold uppercase mb-4">Library Points</h3>
          <p className="text-4xl font-black text-emerald-600">850</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100">
          <h2 className="text-xl font-bold">Issued Books</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-8 py-4">Book Title</th>
                <th className="px-8 py-4">Issue Date</th>
                <th className="px-8 py-4">Due Date</th>
                <th className="px-8 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_LIBRARY.map((book) => (
                <tr key={book.id}>
                  <td className="px-8 py-5">
                    <p className="font-bold text-slate-900">{book.title}</p>
                    <p className="text-xs text-slate-500">{book.author}</p>
                  </td>
                  <td className="px-8 py-5 text-sm text-slate-600 font-medium">{book.issueDate}</td>
                  <td className="px-8 py-5 text-sm text-slate-600 font-medium">{book.dueDate}</td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      book.status === 'Overdue' ? 'bg-rose-100 text-rose-600' :
                      book.status === 'Issued' ? 'bg-blue-100 text-blue-600' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {book.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LibraryPage;

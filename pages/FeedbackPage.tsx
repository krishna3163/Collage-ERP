
import React, { useState } from 'react';
import { User } from '../types';
import { Star, Send, ShieldCheck } from 'lucide-react';

const FeedbackPage: React.FC<{ user: User }> = ({ user }) => {
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    "Course content clarity and organization",
    "Faculty's responsiveness to queries",
    "Effectiveness of lab/practical sessions",
    "Relevance of assignments to exams"
  ];

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto flex flex-col items-center justify-center py-20 text-center space-y-6">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
          <ShieldCheck className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-black text-slate-900">Feedback Submitted</h2>
        <p className="text-slate-500 text-lg">Thank you for your valuable input. Your responses are anonymous and help us improve the academic experience.</p>
        <button onClick={() => setSubmitted(false)} className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold">Go Back</button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <h2 className="text-2xl font-bold mb-2">Faculty Feedback Form</h2>
        <p className="text-slate-500 mb-10">Academic Session 2023-24 (Even Semester)</p>
        
        <div className="space-y-12">
          {questions.map((q, idx) => (
            <div key={idx} className="space-y-4">
              <p className="font-bold text-slate-800 text-lg">{idx + 1}. {q}</p>
              <div className="flex items-center gap-4">
                {[1, 2, 3, 4, 5].map(num => (
                  <button key={num} className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 hover:border-indigo-500 hover:text-indigo-600 transition-all font-bold text-slate-400">
                    {num}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-10 border-t border-slate-100">
          <label className="block text-sm font-bold text-slate-800 mb-4">Additional Comments (Optional)</label>
          <textarea rows={4} className="w-full p-6 bg-slate-50 border border-slate-200 rounded-3xl outline-none focus:border-indigo-500 transition-all" placeholder="Share your suggestions..."></textarea>
          <button 
            onClick={() => setSubmitted(true)}
            className="mt-8 w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all"
          >
            <Send className="w-5 h-5" />
            Submit Feedback
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackPage;

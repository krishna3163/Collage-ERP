
import React, { useState } from 'react';
import { Notice, User, UserRole } from '../types';
import { Search, Plus, Calendar, User as UserIcon, Tag, Sparkles } from 'lucide-react';

interface NoticePageProps {
  notices: Notice[];
  onAddNotice: (notice: Notice) => void;
  user: User;
}

const NoticePage: React.FC<NoticePageProps> = ({ notices, onAddNotice, user }) => {
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('All');
  const isAdmin = user.role === UserRole.ADMIN || user.role === UserRole.FACULTY;

  const categories = ['All', 'Academic', 'Event', 'Holiday', 'Administrative'];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Campus Notice Board</h2>
          <p className="text-slate-500">Stay updated with the latest university announcements</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all"
          >
            <Plus className="w-5 h-5" />
            New Notice
          </button>
        )}
      </div>

      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
              filter === cat 
                ? 'bg-slate-900 text-white shadow-lg' 
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6">
        {notices
          .filter(n => filter === 'All' || n.category === filter)
          .map((notice) => (
          <div key={notice.noticeId} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between mb-4">
              <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold uppercase tracking-wider">
                {notice.category}
              </span>
              <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {notice.date}
                </div>
                <div className="flex items-center gap-1.5">
                  <UserIcon className="w-3.5 h-3.5" />
                  {notice.createdBy}
                </div>
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-3">
              {notice.title}
            </h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              {notice.description}
            </p>
            <div className="flex items-center gap-3 pt-6 border-t border-slate-50">
               <button className="text-sm font-bold text-indigo-600 hover:underline">Read full document</button>
            </div>
          </div>
        ))}
      </div>

      {/* Basic Post Notice Modal simulation */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">Create Campus Notice</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Title</label>
                <input type="text" className="w-full px-5 py-3 border border-slate-200 rounded-2xl outline-none focus:border-indigo-500" placeholder="E.g. Sports Day 2024" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Category</label>
                <select className="w-full px-5 py-3 border border-slate-200 rounded-2xl outline-none focus:border-indigo-500">
                  <option>Academic</option>
                  <option>Event</option>
                  <option>Holiday</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Content</label>
                <textarea rows={4} className="w-full px-5 py-3 border border-slate-200 rounded-2xl outline-none focus:border-indigo-500" placeholder="Type your announcement here..."></textarea>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 mt-8">
              <button onClick={() => setShowModal(false)} className="px-6 py-3 font-semibold text-slate-500 hover:text-slate-800">Cancel</button>
              <button onClick={() => setShowModal(false)} className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-600/20">Post Notice</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoticePage;

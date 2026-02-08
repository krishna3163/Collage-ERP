
import React, { useState } from 'react';
import { User, StudentDetails } from '../types';
// Fixed: Added missing 'Users' icon to the lucide-react imports
import { Camera, Mail, Phone, MapPin, Briefcase, Calendar, ShieldCheck, HeartPulse, Bus, Home, Landmark, Users } from 'lucide-react';

const ProfilePage: React.FC<{ user: User }> = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);

  const details: StudentDetails = {
    universityRollNo: '2024CSE1024',
    admissionNo: 'ADM/2024/0056',
    course: 'Bachelor of Technology',
    branch: 'Computer Science & Engineering',
    year: 3,
    semester: 6,
    section: 'B',
    batch: '2021-25',
    dateOfBirth: '2003-08-14',
    phone: '+1 (555) 123-4567',
    address: '123 University Ave, Silicon Valley, CA',
    fatherName: 'John Sr. Doe',
    motherName: 'Sarah Doe',
    hostelRoom: '302-B, Nilgiri Hostel',
    busRoute: 'Route 14 (Downtown to Campus)',
    samajKalyanId: 'SK-2024-9981-X',
    bloodGroup: 'O+ve'
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10">
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="h-40 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
        <div className="px-10 pb-10 relative">
          <div className="flex flex-col sm:flex-row items-end gap-6 -mt-16 sm:items-center">
            <div className="relative">
              <img 
                src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`} 
                className="w-40 h-40 rounded-3xl border-8 border-white shadow-xl bg-white" 
                alt="Profile" 
              />
              <button className="absolute bottom-2 right-2 p-3 bg-indigo-600 text-white rounded-2xl shadow-lg border-4 border-white">
                <Camera className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 space-y-1">
              <h2 className="text-3xl font-extrabold text-slate-900">{user.name}</h2>
              <div className="flex flex-wrap items-center gap-4 text-slate-500 font-medium">
                <span className="flex items-center gap-1.5"><Mail className="w-4 h-4" /> {user.email}</span>
                <span className="flex items-center gap-1.5 capitalize"><ShieldCheck className="w-4 h-4" /> {user.role}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-indigo-600" />
              General Details
            </h3>
            <div className="space-y-4">
              <div><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">University Roll</p><p className="font-bold text-slate-800">{details.universityRollNo}</p></div>
              <div><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Admission No</p><p className="font-bold text-slate-800">{details.admissionNo}</p></div>
              <div><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Blood Group</p><p className="font-bold text-rose-600">{details.bloodGroup}</p></div>
            </div>
          </div>

          <div className="bg-indigo-900 text-white p-8 rounded-[2rem] shadow-sm space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2"><Bus className="w-5 h-5" /> Logistical Info</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Home className="w-6 h-6 text-indigo-400" />
                <div><p className="text-xs text-indigo-300 font-medium">Hostel Status</p><p className="font-bold">{details.hostelRoom}</p></div>
              </div>
              <div className="flex items-start gap-4">
                <Bus className="w-6 h-6 text-indigo-400" />
                <div><p className="text-xs text-indigo-300 font-medium">Bus Service</p><p className="font-bold">{details.busRoute}</p></div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3"><Landmark className="w-6 h-6 text-indigo-600" /> Samaj Kalyan & Scholarships</h3>
            <div className="p-8 bg-slate-50 rounded-3xl border border-indigo-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Scholarship Application ID</p>
              <p className="text-2xl font-black text-slate-900">{details.samajKalyanId}</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="px
'use client';

import React from 'react';
import { Download, UploadCloud, BookOpen, Settings } from 'lucide-react';
import { useAppContext } from '@/lib/store';
import { exportToCSV } from '@/lib/exportUtils';
import Link from 'next/link';

export default function Header({ onOpenSettings }: { onOpenSettings?: () => void }) {
  const { state } = useAppContext();

  const handleExport = () => {
    exportToCSV(state);
  };

  return (
    <header className="h-14 bg-slate-900 text-white flex items-center justify-between px-4 md:px-6 border-b border-slate-700 flex-shrink-0">
      <div className="flex items-center gap-3 md:gap-4">
        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-lg flex-shrink-0">C</div>
        <h1 className="text-base md:text-lg font-semibold tracking-tight truncate">
          CampusSync Pro <span className="hidden sm:inline text-slate-400 font-normal text-sm ml-2">v4.2 • Admin Dashboard</span>
        </h1>
      </div>
      <div className="flex items-center gap-2 md:gap-6">
        <Link href="/blog" className="hidden sm:flex items-center gap-1 text-xs text-slate-300 hover:text-white transition-colors">
          <BookOpen size={14} />
          Blog
        </Link>
        <div className="hidden lg:flex items-center gap-2 text-xs bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
          <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
          <span className="text-slate-300 uppercase tracking-widest">Local Session</span>
        </div>
        <div className="flex gap-2">
          {onOpenSettings && (
            <button 
              onClick={onOpenSettings}
              className="md:hidden flex px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded text-xs transition-colors items-center gap-1"
            >
              <Settings size={14} />
            </button>
          )}
          <button 
            onClick={handleExport}
            className="hidden sm:flex px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded text-xs transition-colors items-center gap-1"
          >
            <Download size={14} />
            Export XLSX
          </button>
          <button className="hidden sm:flex px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded text-xs font-medium transition-colors items-center gap-1">
            <UploadCloud size={14} />
            Publish
          </button>
        </div>
      </div>
    </header>
  );
}

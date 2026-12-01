import React from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen } from 'lucide-react';

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-full w-full bg-white overflow-y-auto">
      <header className="sticky top-0 z-50 bg-slate-900 text-white flex items-center justify-between px-6 py-4 shadow-md">
        <div className="flex items-center gap-4">
          <Link href="/" className="p-2 hover:bg-slate-800 rounded-full transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-lg">C</div>
          <h1 className="text-xl font-semibold tracking-tight">CampusSync <span className="text-blue-400 font-bold">Blog</span></h1>
        </div>
        <div className="flex gap-4">
          <Link href="/" className="text-sm font-medium hover:text-blue-400 transition-colors">App</Link>
        </div>
      </header>
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        {children}
      </main>
      <footer className="bg-slate-50 border-t border-slate-200 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500">
          <p>© {new Date().getFullYear()} CampusSync Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

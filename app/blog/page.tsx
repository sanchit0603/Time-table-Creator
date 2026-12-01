import React from 'react';
import Link from 'next/link';
import { blogPosts } from '@/lib/blogData';
import { Calendar, User } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog | CampusSync Pro - Time Table Creator',
  description: 'Read the latest articles about scheduling, time table creators, and school administration.',
  keywords: 'time table creator, schedule maker, class timetable generator, school schedule',
};

export default function BlogIndex() {
  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
          The <span className="text-blue-600">Scheduling</span> Blog
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Insights, tips, and guides on using a time table creator to optimize your school&apos;s schedule.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <Link href={`/blog/${post.slug}`} key={post.slug} className="group flex flex-col h-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="h-48 bg-slate-100 relative border-b border-slate-200 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 group-hover:scale-105 transition-transform duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                <h3 className="text-xl font-bold text-slate-800 opacity-20 group-hover:opacity-30 transition-opacity">{post.title}</h3>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                {post.title}
              </h2>
              <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-3">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                <span className="flex items-center gap-1 text-xs font-medium text-slate-700">
                  <User size={14} /> {post.author}
                </span>
                <span className="text-blue-600 text-sm font-semibold group-hover:translate-x-1 transition-transform">Read more →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

import React from 'react';
import { blogPosts } from '@/lib/blogData';
import { notFound } from 'next/navigation';
import Markdown from 'react-markdown';
import { Calendar, User, ArrowLeft, Tag } from 'lucide-react';
import Link from 'next/link';
import { Metadata } from 'next';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const post = blogPosts.find(p => p.slug === resolvedParams.slug);
  
  if (!post) {
    return { title: 'Post Not Found' };
  }

  return {
    title: `${post.title} | CampusSync Blog`,
    description: post.excerpt,
    keywords: post.keywords.join(', '),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    }
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = blogPosts.find(p => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  // Generate JSON-LD Schema
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: new Date(post.date).toISOString(),
    author: {
      '@type': 'Person',
      name: post.author,
    },
    description: post.excerpt,
  };

  return (
    <article className="max-w-3xl mx-auto pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      
      <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition-colors mb-8">
        <ArrowLeft size={16} /> Back to all articles
      </Link>
      
      <header className="mb-10 text-center space-y-4 border-b border-slate-200 pb-10">
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {post.keywords.map(kw => (
            <span key={kw} className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100">
              <Tag size={10} /> {kw}
            </span>
          ))}
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">{post.title}</h1>
        <div className="flex items-center justify-center gap-6 text-slate-500 text-sm pt-4">
          <span className="flex items-center gap-1.5"><Calendar size={16} className="text-slate-400" /> {post.date}</span>
          <span className="flex items-center gap-1.5"><User size={16} className="text-slate-400" /> {post.author}</span>
        </div>
      </header>

      <div className="prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-600 hover:prose-a:text-blue-500">
        <div className="markdown-body">
          <Markdown>{post.content}</Markdown>
        </div>
      </div>
      
      <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
          <h4 className="text-lg font-bold text-slate-900 mb-2">Ready to optimize your schedule?</h4>
          <p className="text-slate-600 text-sm">Experience the ultimate time table creator for schools.</p>
        </div>
        <Link href="/" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all text-sm">
          Try CampusSync Pro
        </Link>
      </div>
    </article>
  );
}

import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'CampusSync Pro',
  description: 'Timetable management for schools and colleges',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="h-full">
      <body suppressHydrationWarning className="m-0 h-full flex flex-col overflow-hidden bg-slate-100 font-sans text-slate-800">
        {children}
      </body>
    </html>
  );
}

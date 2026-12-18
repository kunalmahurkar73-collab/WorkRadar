import type { Metadata } from 'next';
import { AppShell, DemoProvider } from '@/components/app-shell';
import './globals.css';
export const metadata: Metadata = { title: 'WorkRadar — Synthetic Demo', description: 'Historical synthetic work-priority demonstration' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><DemoProvider><AppShell>{children}</AppShell></DemoProvider></body></html>; }

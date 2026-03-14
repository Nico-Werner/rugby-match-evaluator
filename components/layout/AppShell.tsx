'use client';

import Link from 'next/link';
import { AuthStatus } from '@/components/auth/AuthStatus';
import { useAuth } from '@/components/providers/AuthProvider';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, profile } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 px-6 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-lg font-semibold text-slate-900">
            Rugby Match Evaluator
          </Link>
          <nav className="flex items-center gap-4 text-sm text-slate-600">
            {user && (
              <>
                <Link href="/matches">Partidos</Link>
                <Link href="/teams">Equipos</Link>
                {profile?.role === 'SUPER_ADMIN' && <Link href="/admin">Admin</Link>}
              </>
            )}
            <AuthStatus />
          </nav>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-6 py-8">{children}</main>
    </div>
  );
}

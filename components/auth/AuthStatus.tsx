'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '@/components/providers/AuthProvider';
import { signOut } from '@/lib/services/auth';

export function AuthStatus() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="h-8 w-24 animate-pulse rounded bg-slate-200" />;
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600"
      >
        Ingresar con Google
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3">
      {user.photoURL && (
        <Image
          src={user.photoURL}
          alt={user.displayName ?? 'Usuario'}
          width={32}
          height={32}
          className="rounded-full"
        />
      )}
      <div className="text-sm leading-tight">
        <p className="font-semibold text-slate-900">{user.displayName ?? user.email}</p>
        <button type="button" className="text-xs text-slate-500" onClick={() => void signOut()}>
          Salir
        </button>
      </div>
    </div>
  );
}

'use client';

import 'firebaseui/dist/firebaseui.css';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/AuthProvider';
import { FirebaseAuthUI } from '@/components/auth/FirebaseAuthUI';

export default function LoginPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace('/matches');
    }
  }, [loading, user, router]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md items-center justify-center">
      <FirebaseAuthUI />
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { auth } from '@/lib/firebase/auth';
import { GoogleAuthProvider } from 'firebase/auth';
import * as firebaseui from 'firebaseui';

export function FirebaseAuthUI() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ui = firebaseui.auth.AuthUI.getInstance() ?? new firebaseui.auth.AuthUI(auth);

    ui.start(containerRef.current, {
      signInFlow: 'popup',
      signInOptions: [GoogleAuthProvider.PROVIDER_ID],
      signInSuccessUrl: '/matches',
      callbacks: {
        signInSuccessWithAuthResult: () => false
      }
    });

    return () => {
      ui.reset();
    };
  }, []);

  return <div ref={containerRef} />;
}

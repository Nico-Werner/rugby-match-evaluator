'use client';

import { signOut as firebaseSignOut } from 'firebase/auth';
import { auth } from '@/lib/firebase/auth';

export const signOut = () => firebaseSignOut(auth);

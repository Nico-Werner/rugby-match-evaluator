import { initializeApp, getApp, getApps } from 'firebase/app';
import { firebaseClientConfig } from '@/lib/env';

export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseClientConfig);

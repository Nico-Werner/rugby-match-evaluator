'use client';

import { collection, doc, getDoc, onSnapshot, orderBy, query, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firestore';

export type UserRecord = {
  email: string | null;
  role: 'COACH' | 'MANAGER' | 'SUPER_ADMIN';
  createdAt: string;
};

export type UserWithId = UserRecord & { id: string };

const usersCollection = collection(db, 'users');

export async function ensureUserDocument(user: { uid: string; email: string | null }) {
  if (!user?.uid) return;
  const ref = doc(usersCollection, user.uid);
  const snapshot = await getDoc(ref);
  if (snapshot.exists()) return;

  const record: UserRecord = {
    email: user.email,
    role: 'COACH',
    createdAt: new Date().toISOString()
  };

  await setDoc(ref, record);
}

export function subscribeToUsers(onChange: (users: UserWithId[]) => void) {
  const q = query(usersCollection, orderBy('email'));
  return onSnapshot(q, (snapshot) => {
    const records: UserWithId[] = snapshot.docs.map((docSnapshot) => ({
      id: docSnapshot.id,
      ...(docSnapshot.data() as UserRecord)
    }));
    onChange(records);
  });
}

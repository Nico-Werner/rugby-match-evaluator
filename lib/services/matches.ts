'use client';

import { collection, addDoc, serverTimestamp, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase/firestore';
import type { MatchRecord, NewMatchPayload } from '@/lib/types/match';

const matchesCollection = collection(db, 'matches');

export async function createMatch(payload: NewMatchPayload) {
  const doc = await addDoc(matchesCollection, {
    ...payload,
    scheduledAt: payload.scheduledAt.toISOString(),
    status: 'scheduled',
    createdAt: serverTimestamp()
  });
  return doc.id;
}

export function subscribeToMatches(onChange: (matches: MatchRecord[]) => void) {
  const q = query(matchesCollection, orderBy('scheduledAt', 'desc'), limit(20));
  return onSnapshot(q, (snapshot) => {
    const records: MatchRecord[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<MatchRecord, 'id'>)
    }));
    onChange(records);
  });
}

'use client';

import { addDoc, collection } from 'firebase/firestore';
import { db } from '@/lib/firebase/firestore';

export type MatchLogPayload = {
  fieldId: string;
  fieldLabel: string;
  delta: number;
  resultingValue: number;
  timestampMs: number;
  period: number;
};

export async function recordMatchLog(matchId: string, payload: MatchLogPayload) {
  const logsRef = collection(db, 'matches', matchId, 'logs');
  await addDoc(logsRef, {
    ...payload,
    createdAt: new Date().toISOString()
  });
}

'use client';

import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  where
} from 'firebase/firestore';
import { db } from '@/lib/firebase/firestore';
import type { GroupFormPayload, GroupRecord, TeamFormPayload, TeamRecord } from '@/lib/types/group';

const groupsCollection = collection(db, 'groups');
const teamsCollection = collection(db, 'teams');

export async function createGroup(payload: GroupFormPayload) {
  await addDoc(groupsCollection, {
    ...payload,
    createdAt: new Date().toISOString()
  });
}

export async function updateGroupMembers(groupId: string, updates: Partial<GroupFormPayload>) {
  const ref = doc(db, 'groups', groupId);
  await updateDoc(ref, updates);
}

export function subscribeToGroups(onChange: (groups: GroupRecord[]) => void) {
  const q = query(groupsCollection, orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const records: GroupRecord[] = snapshot.docs.map((docSnapshot) => ({
      id: docSnapshot.id,
      ...(docSnapshot.data() as Omit<GroupRecord, 'id'>)
    }));
    onChange(records);
  });
}

export async function createTeam(payload: TeamFormPayload) {
  await addDoc(teamsCollection, {
    ...payload,
    createdAt: new Date().toISOString()
  });
}

export async function updateTeam(teamId: string, updates: Partial<TeamFormPayload>) {
  const ref = doc(db, 'teams', teamId);
  await updateDoc(ref, updates);
}

export function subscribeToTeams(onChange: (teams: TeamRecord[]) => void, groupId?: string) {
  const q = groupId
    ? query(teamsCollection, where('groupId', '==', groupId))
    : query(teamsCollection, orderBy('createdAt', 'desc'));

  return onSnapshot(q, (snapshot) => {
    const records: TeamRecord[] = snapshot.docs.map((docSnapshot) => ({
      id: docSnapshot.id,
      ...(docSnapshot.data() as Omit<TeamRecord, 'id'>)
    }));
    onChange(records);
  });
}

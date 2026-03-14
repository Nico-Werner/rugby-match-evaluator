export type MatchStatus = 'scheduled' | 'live' | 'completed';

export type MatchRecord = {
  id: string;
  teamId: string;
  teamName: string;
  groupId: string;
  rivalName: string;
  scheduledAt: string;
  status: MatchStatus;
  periodLengthMinutes: number;
};

export type NewMatchPayload = {
  groupId: string;
  teamId: string;
  teamName: string;
  rivalName: string;
  periodLengthMinutes: number;
  scheduledAt: Date;
};

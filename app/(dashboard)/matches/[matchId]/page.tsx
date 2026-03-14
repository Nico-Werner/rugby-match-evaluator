import { MatchWorkspace } from '@/components/matches/MatchWorkspace';

export default function MatchDetailPage({ params }: { params: { matchId: string } }) {
  return <MatchWorkspace matchId={params.matchId} />;
}

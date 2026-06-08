'use client';

import { useEffect, useState } from 'react';
import { getMatchesByLeague } from '../../services/api';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function LeaguePage() {
  const { id } = useParams();
  const [matches, setMatches] = useState<any[]>([]);
  const [selectedRound, setSelectedRound] = useState<string>('');

  useEffect(() => {
    getMatchesByLeague(Number(id)).then(data => {
      setMatches(data);
      if (data.length > 0) {
        const rounds = [...new Set(data.map((m: any) => m.round))];
        setSelectedRound(rounds[rounds.length - 1] as string);
      }
    });
  }, [id]);

  const rounds = [...new Set(matches.map((m: any) => m.round))];
  const filteredMatches = matches.filter((m: any) => m.round === selectedRound);

  return (
    <main style={{ minHeight: '100vh', background: '#0a0a0f', color: '#fff', fontFamily: 'Georgia, serif' }}>
      <div style={{ borderBottom: '1px solid #1e1e2e', padding: '24px 48px', display: 'flex', alignItems: 'center', gap: '24px' }}>
        <Link href="/" style={{ color: '#555', textDecoration: 'none', fontSize: '13px' }}>← Back</Link>
        <div style={{ width: '1px', height: '16px', background: '#1e1e2e' }} />
        <span style={{ fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', color: '#22c55e' }}>{matches[0]?.leagueName}</span>
      </div>

      <div style={{ padding: '24px 48px', borderBottom: '1px solid #1e1e2e' }}>
        <select
          value={selectedRound}
          onChange={e => setSelectedRound(e.target.value)}
          style={{
            background: '#0f0f1a',
            border: '1px solid #1e1e2e',
            color: '#fff',
            padding: '10px 20px',
            fontSize: '13px',
            letterSpacing: '2px',
            cursor: 'pointer',
            borderRadius: '2px',
            outline: 'none',
            minWidth: '200px'
          }}
        >
          {rounds.map((round: any) => (
            <option key={round} value={round}>{round}</option>
          ))}
        </select>
      </div>

      <div style={{ padding: '32px 48px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {filteredMatches.map((match: any) => (
            <Link href={`/matches/${match.id}`} key={match.id} style={{ textDecoration: 'none' }}>
              <div style={{
                background: '#0f0f1a',
                border: '1px solid #1e1e2e',
                padding: '20px 32px',
                display: 'flex',
                alignItems: 'center',
                gap: '24px',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = '#22c55e';
                  (e.currentTarget as HTMLElement).style.background = '#161625';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = '#1e1e2e';
                  (e.currentTarget as HTMLElement).style.background = '#0f0f1a';
                }}
              >
                <span style={{ fontSize: '11px', color: '#555', minWidth: '60px' }}>
                  {new Date(match.matchDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                </span>
                <span style={{ flex: 1, textAlign: 'right', fontSize: '15px', fontWeight: '600', color: '#fff' }}>{match.homeTeamName}</span>
                <div style={{
                  background: match.status === 'Finished' ? '#0f1a0f' : '#1a1a0f',
                  border: `1px solid ${match.status === 'Finished' ? '#22c55e33' : '#55550033'}`,
                  padding: '8px 20px',
                  minWidth: '80px',
                  textAlign: 'center',
                  borderRadius: '2px'
                }}>
                  <span style={{ fontSize: '18px', fontWeight: '700', color: match.status === 'Finished' ? '#22c55e' : '#888', fontFamily: 'monospace' }}>
                    {match.homeScore} — {match.awayScore}
                  </span>
                </div>
                <span style={{ flex: 1, fontSize: '15px', fontWeight: '600', color: '#fff' }}>{match.awayTeamName}</span>
                <span style={{
                  fontSize: '10px',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  color: match.status === 'Finished' ? '#22c55e' : '#555',
                  minWidth: '70px',
                  textAlign: 'right'
                }}>
                  {match.status === 'Finished' ? 'FT' : 'Upcoming'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
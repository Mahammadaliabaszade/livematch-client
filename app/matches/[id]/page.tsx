'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function MatchPage() {
  const params = useParams();
  const [match, setMatch] = useState<any>(null);

  useEffect(() => {
    if (!params?.id) return;
    fetch(`http://localhost:5056/api/matches/${params.id}`)
      .then(res => res.json())
      .then(data => setMatch(data))
      .catch(err => console.error(err));
  }, [params]);

  if (!match) return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', color: '#555', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Georgia, serif' }}>
      Loading...
    </div>
  );

  return (
    <main style={{ minHeight: '100vh', background: '#0a0a0f', color: '#fff', fontFamily: 'Georgia, serif' }}>
      <div style={{ borderBottom: '1px solid #1e1e2e', padding: '24px 48px', display: 'flex', alignItems: 'center', gap: '24px' }}>
        <Link href="/" style={{ color: '#555', textDecoration: 'none', fontSize: '13px' }}>← Back</Link>
        <div style={{ width: '1px', height: '16px', background: '#1e1e2e' }} />
        <span style={{ fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', color: '#22c55e' }}>{match.leagueName}</span>
      </div>

      <div style={{ padding: '80px 48px', maxWidth: '800px', margin: '0 auto' }}>
        <p style={{ fontSize: '11px', color: '#555', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '48px' }}>
          {new Date(match.matchDate).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '32px', marginBottom: '64px' }}>
          <div style={{ textAlign: 'right' }}>
            <h2 style={{ fontSize: '28px', fontWeight: '600', margin: 0, lineHeight: 1.2 }}>{match.homeTeamName}</h2>
            <p style={{ color: '#555', fontSize: '12px', letterSpacing: '2px', marginTop: '8px' }}>HOME</p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{
              background: '#0f1a0f',
              border: '1px solid #22c55e33',
              padding: '24px 40px',
              borderRadius: '4px'
            }}>
              <span style={{ fontSize: '56px', fontWeight: '900', color: '#22c55e', fontFamily: 'monospace', letterSpacing: '4px' }}>
                {match.homeScore}—{match.awayScore}
              </span>
            </div>
            <p style={{
              marginTop: '12px',
              fontSize: '10px',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: match.status === 'Finished' ? '#22c55e' : '#555'
            }}>
              {match.status === 'Finished' ? 'Full Time' : 'Upcoming'}
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '28px', fontWeight: '600', margin: 0, lineHeight: 1.2 }}>{match.awayTeamName}</h2>
            <p style={{ color: '#555', fontSize: '12px', letterSpacing: '2px', marginTop: '8px' }}>AWAY</p>
          </div>
        </div>
      </div>
    </main>
  );
}
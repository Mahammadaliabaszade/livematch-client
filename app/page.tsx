'use client';

import { useEffect, useState } from 'react';
import { getLeagues } from './services/api';
import Link from 'next/link';

export default function Home() {
  const [leagues, setLeagues] = useState<any[]>([]);

  useEffect(() => {
    getLeagues().then(setLeagues);
  }, []);

  return (
    <main style={{ minHeight: '100vh', background: '#0a0a0f', color: '#fff', fontFamily: 'Georgia, serif', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div style={{ borderBottom: '1px solid #1e1e2e', padding: '24px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
          <h1 style={{ fontSize: '20px', fontWeight: '700', letterSpacing: '4px', textTransform: 'uppercase', margin: 0 }}>LiveMatch</h1>
        </div>
        <span style={{ fontSize: '11px', color: '#555', letterSpacing: '2px' }}>2025/26 SEASON</span>
      </div>

      {/* Hero */}
      <div style={{ padding: '80px 48px 48px', flex: 1 }}>
        <p style={{ color: '#555', fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px' }}>Football Results & Fixtures</p>
        <h2 style={{ fontSize: '56px', fontWeight: '400', margin: '0 0 64px 0', lineHeight: 1.1 }}>
          Europe's<br />
          <em style={{ color: '#22c55e' }}>Top Leagues</em>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px' }}>
          {leagues.map((league: any, i: number) => (
            <Link href={`/leagues/${league.id}`} key={league.id} style={{ textDecoration: 'none' }}>
              <div
                style={{
                  background: '#0f0f1a',
                  border: '1px solid #1e1e2e',
                  padding: '32px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = '#161625';
                  (e.currentTarget as HTMLElement).style.borderColor = '#22c55e';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = '#0f0f1a';
                  (e.currentTarget as HTMLElement).style.borderColor = '#1e1e2e';
                }}
              >
                <span style={{ fontSize: '28px', color: '#1e1e2e', fontWeight: '900', minWidth: '36px' }}>0{i + 1}</span>
                {league.logo && <img src={league.logo} alt={league.name} style={{ width: '40px', height: '40px', objectFit: 'contain' }} />}
                <div>
                  <p style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#fff' }}>{league.name}</p>
                  <p style={{ margin: '4px 0 0', fontSize: '11px', color: '#555', letterSpacing: '2px' }}>{league.country}</p>
                </div>
                <span style={{ marginLeft: 'auto', color: '#333', fontSize: '20px' }}>→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ borderTop: '1px solid #1e1e2e', padding: '24px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '11px', color: '#333', letterSpacing: '2px' }}>LIVEMATCH © 2025</span>
        <a
          href="https://www.linkedin.com/in/mahammadali-abaszada-60998220a"
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: '12px', color: '#aaa', letterSpacing: '2px', textDecoration: 'none' }}
        >
          Developed by Mahammadali Abaszada →
        </a>
      </div>

    </main>
  );
}
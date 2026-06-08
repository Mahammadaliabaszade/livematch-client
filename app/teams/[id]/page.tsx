'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function TeamPage() {
  const params = useParams();
  const [team, setTeam] = useState<any>(null);

  useEffect(() => {
    if (!params?.id) return;

    fetch(`http://localhost:5056/api/teams/${params.id}/players`)
      .then(res => res.json())
      .then(data => setTeam(data))
      .catch(err => console.error(err));
  }, [params]);

  if (!team) return <div className="min-h-screen bg-gray-900 text-white p-8">Loading...</div>;

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <Link href="/" className="text-blue-400 hover:underline mb-6 block">← Back</Link>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">{team.name}</h1>
        <p className="text-gray-400 mb-8">{team.leagueName}</p>
      </div>
    </main>
  );
}
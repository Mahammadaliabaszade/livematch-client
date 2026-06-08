const API_URL = 'https://livematch-87pn.onrender.com/api';


export async function getLeagues() {
    const res = await fetch(`${API_URL}/leagues`);
    return res.json();
}

export async function getTeamsByLeague(leagueId: number) {
    const res = await fetch(`${API_URL}/teams/league/${leagueId}`);
    return res.json();
}

export async function getMatchesByLeague(leagueId: number) {
    const res = await fetch(`${API_URL}/matches/league/${leagueId}`);
    return res.json();
}

export async function getMatchById(matchId: number) {
    const res = await fetch(`${API_URL}/matches/${matchId}`);
    return res.json();
}

export async function getTeamById(teamId: number) {
    const res = await fetch(`${API_URL}/teams/${teamId}`);
    return res.json();
}
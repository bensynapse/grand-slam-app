import axios from 'axios';

/**
 * Optional secondary tennis source (livetennisapi.com).
 *
 * This is only used as a fallback when the primary provider in `tennisApi`
 * fails, and only when NEXT_PUBLIC_LIVETENNISAPI_KEY is set. With the variable
 * unset every export here is inert and no request is ever made.
 *
 * Responses are adapted to the same shape the primary provider returns, so
 * `LiveMatchCard` and the `useTennisData` hooks consume it unchanged. Fields
 * this source does not carry (venue, competitor qualifier) are left undefined
 * rather than filled with a guess — the components already fall back for them.
 */

const API_KEY = process.env.NEXT_PUBLIC_LIVETENNISAPI_KEY;
const BASE_URL =
  process.env.NEXT_PUBLIC_LIVETENNISAPI_URL || 'https://api.livetennisapi.com/api/public/v1';

export const isLiveTennisApiConfigured = () => Boolean(API_KEY);

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${API_KEY}`,
    Accept: 'application/json',
  },
});

// The subset of the provider's Match schema this adapter reads.
interface SourcePlayer {
  name?: string | null;
}

interface SourceScore {
  // Every score array is player-major: index 0 is player 1, index 1 is player 2.
  sets?: number[] | null;
  // [[p1 games per set], [p2 games per set]] — [[6, 3], [4, 4]] is 6-4 then 3-4.
  games?: number[][] | null;
}

interface SourceMatch {
  id?: number;
  tournament?: string | null;
  round?: string | null;
  status?: string | null;
  event_status?: string | null;
  scheduled_time?: string | null;
  players?: { p1?: SourcePlayer | null; p2?: SourcePlayer | null } | null;
  score?: SourceScore | null;
}

interface SourceListResponse {
  data?: SourceMatch[] | null;
}

/** The primary provider's match summary shape, as consumed by LiveMatchCard. */
export interface MatchSummary {
  id: string;
  sport_event: {
    id: string;
    start_time?: string;
    tournament: { name: string };
    competitors: Array<{ name: string }>;
    round?: { name: string };
  };
  sport_event_status: {
    status: string;
    match_status?: string;
    home_score: string;
    away_score: string;
    period_scores: Array<{ home_score: string; away_score: string }>;
  };
}

/**
 * Per-set games, read player-major. `games[0][i]` is player 1's games in set i
 * and `games[1][i]` is player 2's. Completed matches carry empty games arrays,
 * which correctly yields no period scores.
 */
const toPeriodScores = (score?: SourceScore | null) => {
  const games = score?.games ?? [];
  const homeGames = Array.isArray(games[0]) ? games[0] : [];
  const awayGames = Array.isArray(games[1]) ? games[1] : [];

  return Array.from({ length: Math.min(homeGames.length, awayGames.length) }, (_, i) => ({
    home_score: String(homeGames[i] ?? 0),
    away_score: String(awayGames[i] ?? 0),
  }));
};

const adaptMatch = (match: SourceMatch): MatchSummary => {
  const id = String(match.id ?? '');
  const sets = match.score?.sets ?? [];

  return {
    id,
    sport_event: {
      id,
      // Omitted when absent rather than defaulted to a date we do not have.
      ...(match.scheduled_time ? { start_time: match.scheduled_time } : {}),
      tournament: { name: match.tournament ?? '' },
      competitors: [
        { name: match.players?.p1?.name ?? '' },
        { name: match.players?.p2?.name ?? '' },
      ],
      ...(match.round ? { round: { name: match.round } } : {}),
    },
    sport_event_status: {
      status: match.status ?? '',
      ...(match.event_status ? { match_status: match.event_status } : {}),
      // Sets won, matching the aggregate the card shows beside each player.
      home_score: String(sets[0] ?? 0),
      away_score: String(sets[1] ?? 0),
      period_scores: toPeriodScores(match.score),
    },
  };
};

const fetchMatches = async (status: 'live' | 'upcoming'): Promise<MatchSummary[]> => {
  const response = await api.get<SourceListResponse>('/matches', {
    params: { status, limit: 200 },
  });

  return (response.data?.data ?? []).map(adaptMatch);
};

export const liveTennisApi = {
  getLiveMatches: () => fetchMatches('live'),
  getUpcomingMatches: () => fetchMatches('upcoming'),
};

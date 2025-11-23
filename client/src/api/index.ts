import type { DecodeResult, WallOfShameResponse } from '../types';

const API_BASE = '/api';

export async function decodeText(text: string): Promise<DecodeResult> {
  const response = await fetch(`${API_BASE}/translations/decode`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    throw new Error('Failed to decode text');
  }

  return response.json();
}

export async function getWallOfShame(limit = 20, offset = 0): Promise<WallOfShameResponse> {
  const response = await fetch(
    `${API_BASE}/translations/wall-of-shame?limit=${limit}&offset=${offset}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch wall of shame');
  }

  return response.json();
}

export async function submitTranslation(corporateBS: string, honestTranslation: string): Promise<void> {
  const response = await fetch(`${API_BASE}/translations/submit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ corporateBS, honestTranslation }),
  });

  if (!response.ok) {
    throw new Error('Failed to submit translation');
  }
}

export async function vote(id: number, voteType: 'up' | 'down'): Promise<void> {
  const response = await fetch(`${API_BASE}/translations/${id}/vote`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ voteType }),
  });

  if (!response.ok) {
    throw new Error('Failed to vote');
  }
}

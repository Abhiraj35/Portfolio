import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';

import { GET } from './route';

describe('LeetCode API route', () => {
  it('returns a JSON error when the username is missing', async () => {
    const response = await GET(
      new NextRequest('http://localhost/api/leetcode'),
    );

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      error: 'Missing username',
    });
  });
});

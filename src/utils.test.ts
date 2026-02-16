import { describe, it, expect, vi } from 'vitest';
import { fetchExternalData } from './server.js';  // Adjust import

vi.mock('node:fetch');  // Mock fetch for unit tests

const mockFetch = vi.fn();
global.fetch = mockFetch as any;

describe('External Data Fetch', () => {
  it('processes users correctly', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [{ id: 1, name: 'John', email: 'j@e.com' }]
    });

    const data = await fetchExternalData('https://fake.com/users');
    expect(data).toEqual([{ id: 1, name: 'John', email: 'j@e.com' }]);
  });

  it('handles fetch errors', async () => {
    // Mock a BAD HTTP response (4xx/5xx → !res.ok)
    mockFetch.mockResolvedValueOnce({
      ok: false,  // Triggers the throw in fetchExternalData
      status: 500
    } as Response);
    await expect(fetchExternalData('https://fail.com')).rejects.toThrow('External API failed');
  });
});

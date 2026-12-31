import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import { openVoteSites, voteSites } from './sites';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('fast voting', () => {
  it('opens each listed destination once and disconnects its opener', () => {
    const tabs = voteSites.map(() => ({ opener: {}, closed: false }));
    let next = 0;
    const open = vi.fn(() => tabs[next++]);
    vi.stubGlobal('window', { open });

    expect(openVoteSites()).toBe(
      'All 4 tabs opened. Submit your vote on each site.'
    );
    expect(open.mock.calls).toEqual(
      voteSites.map(({ href }) => [href, '_blank'])
    );
    expect(tabs.map((tab) => tab.opener)).toEqual([null, null, null, null]);
  });

  it('offers manual voting when the browser blocks all pop-ups', () => {
    const open = vi.fn(() => null);
    vi.stubGlobal('window', { open });

    expect(openVoteSites()).toBe(
      'No tabs opened. Use the links below to vote one site at a time.'
    );
    expect(open).toHaveBeenCalledTimes(4);
  });

  it('names just the missing sites and continues after an error', () => {
    const open = vi
      .fn()
      .mockReturnValueOnce(null)
      .mockImplementationOnce(() => {
        throw new Error('Pop-up denied');
      })
      .mockReturnValueOnce({ closed: true })
      .mockReturnValueOnce({ closed: false });
    vi.stubGlobal('window', { open });

    expect(openVoteSites()).toBe(
      '1 of 4 tabs opened. Use the links below for MCSL, MCSO, MCMP.'
    );
    expect(open).toHaveBeenCalledTimes(4);
  });
});

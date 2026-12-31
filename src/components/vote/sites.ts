export const voteSites = [
  {
    name: 'MCSL',
    href: 'https://minecraft-server-list.com/server/413910/vote/',
  },
  { name: 'MCSO', href: 'https://minecraftservers.org/vote/460247' },
  { name: 'MCMP', href: 'https://minecraft-mp.com/server/174434/vote/' },
  { name: 'TMCS', href: 'https://topminecraftservers.org/vote/29272' },
] as const;

export function openVoteSites() {
  const missing: string[] = [];
  for (const { name, href } of voteSites) {
    try {
      // The noopener feature returns null even on success. Detach the opener
      // synchronously, before the new tab navigates to the voting site.
      const tab = window.open(href, '_blank');
      if (tab && !tab.closed) {
        tab.opener = null;
        continue;
      }
    } catch {
      // Some browsers throw instead of returning null for a blocked pop-up.
    }
    missing.push(name);
  }

  const total = voteSites.length;
  if (!missing.length)
    return `All ${total} tabs opened. Submit your vote on each site.`;
  if (missing.length === total)
    return 'No tabs opened. Use the links below to vote one site at a time.';
  return `${total - missing.length} of ${total} tabs opened. Use the links below for ${missing.join(', ')}.`;
}

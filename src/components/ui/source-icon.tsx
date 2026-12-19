// Generic, code-drawn source pictograms (not the vendors' official logos, so no trademark or asset-rights issue).
const STYLE: Readonly<Record<string, { bg: string; fg: string; glyph: React.ReactNode }>> = {
  Slack: { bg: '#4A154B', fg: '#fff', glyph: <path d="M9 4 7.5 20M16.5 4 15 20M4 9h16M3.5 15h16" strokeWidth="2.2" fill="none" stroke="currentColor" strokeLinecap="round" /> },
  Jira: { bg: '#0B5FD9', fg: '#fff', glyph: <path d="M12 3 21 12 12 21 3 12Zm0 5-4 4 4 4 4-4z" fill="currentColor" fillRule="evenodd" /> },
  GitHub: { bg: '#24292F', fg: '#fff', glyph: <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="7" cy="6" r="2.2" /><circle cx="7" cy="18" r="2.2" /><circle cx="17" cy="9" r="2.2" /><path d="M7 8.2v7.6M17 11.2c0 4-6 2.5-10 5" /></g> },
  Outlook: { bg: '#0A7BD1', fg: '#fff', glyph: <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><rect x="3" y="6" width="18" height="12" rx="2" /><path d="m3.5 7.5 8.5 6 8.5-6" /></g> },
  Excel: { bg: '#1D7F4E', fg: '#fff', glyph: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 10h16M4 15h16M10 4v16" /></g> },
  Confluence: { bg: '#2B6CB0', fg: '#fff', glyph: <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 3h9l4 4v14H6z" /><path d="M9 12h7M9 16h7" /></g> },
  PagerDuty: { bg: '#0F7B3F', fg: '#fff', glyph: <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15z" /><path d="M10 21h4" /></g> },
  'Azure DevOps': { bg: '#0F5FA8', fg: '#fff', glyph: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3.5" y="4" width="17" height="16" rx="2" /><path d="M9 4v16M15 4v10" /></g> },
};
export function SourceIcon({ source, size = 20 }: { source: string; size?: number }) {
  const style = STYLE[source] ?? { bg: '#6B5BD2', fg: '#fff', glyph: <path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" fill="currentColor" /> };
  return <span className="source-icon" aria-hidden="true" style={{ width: size, height: size, background: style.bg, color: style.fg }}>
    <svg viewBox="0 0 24 24" width={size * 0.66} height={size * 0.66} focusable="false">{style.glyph}</svg>
  </span>;
}
export function SourceTag({ source }: { source: string }) { return <span className="source-chip source-tag"><SourceIcon source={source} size={18} />{source}</span>; }

export function formatRelativeTime(createdAt: string): string {
  const created = new Date(createdAt).getTime();
  const now = Date.now();
  const diffMs = now - created;
  const diffMinutes = diffMs / (1000 * 60);
  const diffHours = diffMinutes / 60;
  const diffDays = diffHours / 24;

  if (diffMinutes < 60) {
    const m = Math.max(1, Math.round(diffMinutes));
    return `${m}m`;
  }
  if (diffHours < 24) {
    const h = Math.round(diffHours * 10) / 10;
    return `${h}h`;
  }
  if (diffDays < 2) {
    return "Yesterday";
  }
  const d = Math.round(diffDays);
  return `${d}d`;
}

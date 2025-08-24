export function formatRelativeTime(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (seconds < 60) {
    return "ahora";
  } else if (minutes < 60) {
    return `hace ${minutes}m`;
  } else if (hours < 24) {
    return `hace ${hours}h`;
  } else if (days < 7) {
    return `hace ${days} día${days === 1 ? '' : 's'}`;
  } else if (weeks < 4) {
    return `hace ${weeks} semana${weeks === 1 ? '' : 's'}`;
  } else if (months < 12) {
    return `hace ${months} mes${months === 1 ? '' : 'es'}`;
  } else {
    return `hace ${years} año${years === 1 ? '' : 's'}`;
  }
}

const AVATAR_PALETTE = [
  '#4f46e5',
  '#0284c7',
  '#059669',
  '#d97706',
  '#7c3aed',
  '#db2777',
  '#0d9488'
]

const STATUS_BADGE_MAP = {
  Active: 'badge-success',
  Open: 'badge-success',
  'On Leave': 'badge-warning',
  Scheduled: 'badge-info',
  Graduated: 'badge-info',
  Full: 'badge-danger'
}

export function getInitials(name = '') {
  const parts = name
    .replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.)\s+/i, '')
    .trim()
    .split(/\s+/)
  if (parts.length === 0 || !parts[0]) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function getAvatarColor(seed = '') {
  let hash = 0
  for (let i = 0; i < seed.length; i += 1) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash)
  }
  return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length]
}

export function getStatusBadgeClass(status) {
  return STATUS_BADGE_MAP[status] || 'badge-neutral'
}


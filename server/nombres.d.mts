export function datedName(name: string, zone?: string | null, now?: number): string

interface VersionLike {
  medio: { tipo: 'imagen'; hash: string } | { tipo: 'video'; id: string }
}
export function hasNewMedia(before: VersionLike[], after: VersionLike[]): boolean

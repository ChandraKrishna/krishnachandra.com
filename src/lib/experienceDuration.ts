import type { Experience } from '@/types/experience';

function monthIndex(value: string): number {
  const [year, month] = value.split('-').map(Number);
  return year * 12 + month - 1;
}

export function durationInMonths(startMonth: string, endMonth?: string): number {
  const now = new Date();
  const currentMonth = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
  return monthIndex(endMonth || currentMonth) - monthIndex(startMonth) + 1;
}

export function formatDuration(months: number): string {
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
  if (remainingMonths) parts.push(`${remainingMonths} ${remainingMonths === 1 ? 'month' : 'months'}`);
  return parts.length ? parts.join(' ') : 'Less than a month';
}

export function organisationDuration(roles: Experience[]): string {
  const startMonth = roles.reduce((earliest, role) => monthIndex(role.startMonth) < monthIndex(earliest) ? role.startMonth : earliest, roles[0].startMonth);
  const hasCurrentRole = roles.some((role) => !role.endMonth);
  const endMonth = hasCurrentRole ? undefined : roles.reduce((latest, role) => role.endMonth && monthIndex(role.endMonth) > monthIndex(latest) ? role.endMonth : latest, roles[0].endMonth || roles[0].startMonth);
  return formatDuration(durationInMonths(startMonth, endMonth));
}

export function totalExperienceDuration(experience: Experience[]): string {
  const startMonth = experience.reduce((earliest, role) => monthIndex(role.startMonth) < monthIndex(earliest) ? role.startMonth : earliest, experience[0].startMonth);
  return formatDuration(durationInMonths(startMonth));
}

export function totalExperienceYears(experience: Experience[]): number {
  const startMonth = experience.reduce((earliest, role) => monthIndex(role.startMonth) < monthIndex(earliest) ? role.startMonth : earliest, experience[0].startMonth);
  return Math.floor(durationInMonths(startMonth) / 12);
}

import { getTextLocale } from '@/Helpers/Language/Index'

export function formatGiftSentAt(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''

  return new Intl.DateTimeFormat(getTextLocale(), {
    dateStyle: 'short',
    timeStyle: 'short'
  }).format(date)
}

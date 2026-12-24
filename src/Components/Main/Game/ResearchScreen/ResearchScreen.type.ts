export type ResearchTab = 'compose' | 'patterns'

export type ResearchScreenProps = {
  showIntroduction: boolean
  onDismissIntroduction: () => void
  onBack: () => void
}

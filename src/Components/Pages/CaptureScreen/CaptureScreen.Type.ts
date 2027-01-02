import type { DigimonEncounter, DigimonSpecies } from '@/Types/Index'

export type CaptureScreenProps = {
  encounter: DigimonEncounter
  species: DigimonSpecies
  onSuccess: (encounter: DigimonEncounter, noErrors: boolean) => void
  onFlee: (encounterId: string) => Promise<boolean>
  onExit: () => void
}

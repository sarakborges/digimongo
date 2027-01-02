import { performPlayerCloudAction } from '@/Helpers/Systems/PlayerCloud/Index'

export async function updateDigimonNickname(
  digimonId: string,
  nickname: string
): Promise<boolean> {
  try {
    await performPlayerCloudAction('/api/players/digimons/nickname', {
      digimonId,
      nickname
    })
    return true
  } catch (error) {
    console.error('Could not update Digimon nickname.', error)
    return false
  }
}

export function formatFriendCode(friendCode: string): string {
  return friendCode.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ')
}

import { useCallback } from 'react'
import type { Dispatch, FormEvent, SetStateAction } from 'react'

export function usePlayerFriendAddSubmit(
  draft: string,
  setDraft: Dispatch<SetStateAction<string>>,
  isBusy: boolean,
  addFriend: (friendCode: string) => Promise<boolean>
) {
  return useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const normalizedCode = draft.replace(/\D/g, '').slice(0, 12)
      if (normalizedCode.length !== 12 || isBusy) return
      if (await addFriend(normalizedCode)) setDraft('')
    },
    [addFriend, draft, isBusy, setDraft]
  )
}

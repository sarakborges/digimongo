import { useId } from 'react'

import { Input } from '@/DesignSystem/Input'

import { getTexts } from '@/Helpers/Language'

import { AsyncOperationFeedback } from '@/Components/molecules/AsyncOperationFeedback/Index'
import { DigimonDecomposeModal } from '@/Components/organisms/DigimonDecomposeModal/Index'
import { ConfirmationButtons } from '@/Components/molecules/ConfirmationButtons'
import type { DigimonDetailsScreenDialogsProps } from '@/Components/organisms/DigimonDetailsScreenDialogs/DigimonDetailsScreenDialogs.Type'
import { NameEditModal } from '@/Components/organisms/NameEditModal/Index'

export function DigimonDetailsScreenDialogs({
  displayName,
  dialogs
}: DigimonDetailsScreenDialogsProps) {
  const inputId = useId()
  const {
    nicknameOpen,
    decomposeOpen,
    nickname,
    setNickname: onNicknameChange,
    cancelNickname: onNicknameCancel,
    saveNickname: onNicknameSave,
    nicknameIsSaving,
    nicknameHasError,
    retryNicknameSave: onRetryNicknameSave,
    cancelDecompose: onDecomposeCancel,
    confirmDecompose: onDecomposeConfirm,
    decomposeIsSaving,
    decomposeHasError,
    retryDecompose: onRetryDecompose
  } = dialogs

  return (
    <>
      {nicknameOpen && (
        <NameEditModal
          title={getTexts('GAME_DETAILS_RENAME_LABEL', {
            '{{NAME}}': displayName
          })}
          onSave={onNicknameSave}
        >
          <Input
            id={inputId}
            label={getTexts('GAME_DETAILS_NICKNAME_LABEL')}
            value={nickname}
            variant="modal"
            maxLength={24}
            autoComplete="off"
            autoFocus
            disabled={nicknameIsSaving}
            onChange={(event) => onNicknameChange(event.target.value)}
          />
          <AsyncOperationFeedback
            isSaving={nicknameIsSaving}
            errorMessage={
              nicknameHasError
                ? getTexts('GAME_DETAILS_ACTION_SAVE_ERROR')
                : null
            }
            retryLabel={getTexts('GAME_DETAILS_ACTION_RETRY')}
            onRetry={async () => onRetryNicknameSave()}
          />
          <ConfirmationButtons
            cancelLabel={getTexts('GAME_DETAILS_CANCEL_NICKNAME_LABEL')}
            confirmLabel={getTexts('GAME_DETAILS_SAVE_NICKNAME_LABEL')}
            onCancel={onNicknameCancel}
            confirmType="submit"
            cancelDisabled={nicknameIsSaving}
            confirmDisabled={nicknameIsSaving}
          />
        </NameEditModal>
      )}
      {decomposeOpen && (
        <DigimonDecomposeModal
          displayName={displayName}
          onCancel={onDecomposeCancel}
          onConfirm={onDecomposeConfirm}
          status={
            decomposeIsSaving
              ? 'saving'
              : decomposeHasError
                ? 'error'
                : 'idle'
          }
          operationFeedback={
            <AsyncOperationFeedback
              isSaving={decomposeIsSaving}
              errorMessage={
                decomposeHasError
                  ? getTexts('GAME_DETAILS_ACTION_SAVE_ERROR')
                  : null
              }
              retryLabel={getTexts('GAME_DETAILS_ACTION_RETRY')}
              onRetry={onRetryDecompose}
            />
          }
        />
      )}
    </>
  )
}

import { AsyncOperationFeedback } from '../../../Global/AsyncOperationFeedback'
import { DigimonDecomposeModal } from '../DigimonDecomposeModal'
import { NameEditModal } from '../NameEditModal'

import { getTexts } from '../../../../Helpers/Language'
import type {
  DigimonDetailsScreenDialogsState
} from '../../../../Helpers/Systems/DigimonDetails'

type DigimonDetailsScreenDialogsProps = {
  displayName: string
  dialogs: DigimonDetailsScreenDialogsState
}

export function DigimonDetailsScreenDialogs({
  displayName,
  dialogs
}: DigimonDetailsScreenDialogsProps) {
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
      <NameEditModal
        open={nicknameOpen}
        title={getTexts('GAME_DETAILS_RENAME_LABEL', {
          '{{NAME}}': displayName
        })}
        inputId="digimon-nickname-edit"
        inputLabel={getTexts('GAME_DETAILS_NICKNAME_LABEL')}
        value={nickname}
        saveLabel={getTexts('GAME_DETAILS_SAVE_NICKNAME_LABEL')}
        cancelLabel={getTexts('GAME_DETAILS_CANCEL_NICKNAME_LABEL')}
        maxLength={24}
        onChange={onNicknameChange}
        onCancel={onNicknameCancel}
        onSave={onNicknameSave}
        isSaving={nicknameIsSaving}
        operationFeedback={
          <AsyncOperationFeedback
            isSaving={nicknameIsSaving}
            savingMessage={getTexts('GAME_DETAILS_ACTION_SAVING')}
            errorMessage={
              nicknameHasError
                ? getTexts('GAME_DETAILS_ACTION_SAVE_ERROR')
                : null
            }
            retryLabel={getTexts('GAME_DETAILS_ACTION_RETRY')}
            onRetry={async () => onRetryNicknameSave()}
          />
        }
      />
      <DigimonDecomposeModal
        open={decomposeOpen}
        displayName={displayName}
        onCancel={onDecomposeCancel}
        onConfirm={onDecomposeConfirm}
        isSaving={decomposeIsSaving}
        hasError={decomposeHasError}
        operationFeedback={
          <AsyncOperationFeedback
            isSaving={decomposeIsSaving}
            savingMessage={getTexts('GAME_DETAILS_ACTION_SAVING')}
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
    </>
  )
}

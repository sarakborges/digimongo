import { type FC, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { PlayerProfileStatistics } from '../../../../Types'
import { GameTabs } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { NameEditModal } from '../NameEditModal'
import { PlayerProfileActivity } from '../PlayerProfileActivity'
import { PlayerProfileIdentity } from '../PlayerProfileIdentity'
import { FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerProfileScreen.style.css'

type PlayerProfileScreenProps = {
  name: string
  experience: number
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  statistics: PlayerProfileStatistics
  onRenamePlayerName: (name: string) => boolean
  onClose: () => void
}

export const PlayerProfileScreen: FC<PlayerProfileScreenProps> = ({
  name,
  experience,
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  statistics,
  onRenamePlayerName,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'me' | 'friends'>('me')
  const [renameModalOpen, setRenameModalOpen] = useState(false)
  const [nameDraft, setNameDraft] = useState(name)
  const tabs: GameTabOption<'me' | 'friends'>[] = [
    { value: 'me', label: getTexts('GAME_PLAYER_PROFILE_TAB_ME') },
    { value: 'friends', label: getTexts('GAME_PLAYER_PROFILE_TAB_FRIENDS') }
  ]

  function openRenameModal() {
    setNameDraft(name)
    setRenameModalOpen(true)
  }

  function cancelRename() {
    setNameDraft(name)
    setRenameModalOpen(false)
  }

  function saveRename() {
    if (onRenamePlayerName(nameDraft)) {
      setRenameModalOpen(false)
    }
  }

  return (
    <section
      className="player-profile-screen game-screen-surface"
      aria-label={getTexts('GAME_PLAYER_PROFILE_LABEL')}
    >
      <GameTabs
        activeTab={activeTab}
        tabs={tabs}
        ariaLabel={getTexts('GAME_PLAYER_PROFILE_LABEL')}
        onChange={setActiveTab}
      />
      {activeTab === 'me' ? (
        <div
          className="player-profile-screen-content game-screen-tab-panel"
          role="tabpanel"
        >
          <PlayerProfileIdentity
            name={name}
            onRequestRename={openRenameModal}
          />
          <PlayerProfileActivity
            experience={experience}
            digitalEnergy={digitalEnergy}
            codeFragments={codeFragments}
            discoveredPatternsCount={discoveredPatternsCount}
            statistics={statistics}
          />
        </div>
      ) : (
        <div
          className="player-profile-screen-friends game-screen-tab-panel"
          role="tabpanel"
        >
          <p>{getTexts('GAME_PLAYER_PROFILE_FRIENDS_EMPTY')}</p>
        </div>
      )}
      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={getTexts('GAME_CLOSE_MENU')}
        title={getTexts('GAME_CLOSE_MENU')}
        onClick={onClose}
      >
        <FaXmark aria-hidden="true" />
      </Button>
      <NameEditModal
        open={renameModalOpen}
        title={getTexts('GAME_PLAYER_PROFILE_RENAME_NAME_TITLE')}
        inputId="player-name-edit"
        inputLabel={getTexts('GAME_PLAYER_PROFILE_NAME_INPUT_LABEL')}
        value={nameDraft}
        saveLabel={getTexts('GAME_PLAYER_PROFILE_SAVE_NAME_LABEL')}
        cancelLabel={getTexts('GAME_PLAYER_PROFILE_CANCEL_NAME_LABEL')}
        onChange={setNameDraft}
        onCancel={cancelRename}
        onSave={saveRename}
      />
    </section>
  )
}

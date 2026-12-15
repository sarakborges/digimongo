import { type FC, useState } from 'react'

import type {
  PlayerDailyStreaks,
  PlayerProfileStatistics
} from '../../../../Types'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameTabs } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { GameTabsCarousel } from '../GameTabsCarousel'
import { PlayerProfileActivity } from '../PlayerProfileActivity'
import {
  type PlayerFriendsTab,
  PlayerProfileFriends
} from '../PlayerProfileFriends'
import { PlayerProfileIdentity } from '../PlayerProfileIdentity'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerProfileScreen.style.css'

type PlayerProfileScreenProps = {
  name: string
  experience: number
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  statistics: PlayerProfileStatistics
  dailyStreaks: PlayerDailyStreaks
  onRenamePlayerName: (name: string) => boolean | Promise<boolean>
  onToast: (message: string) => void
  onClose: () => void
}

export const PlayerProfileScreen: FC<PlayerProfileScreenProps> = ({
  name,
  experience,
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  statistics,
  dailyStreaks,
  onRenamePlayerName,
  onToast,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'me' | 'friends'>('me')
  const [activeFriendsTab, setActiveFriendsTab] =
    useState<PlayerFriendsTab>('list')
  const friendsTabs: GameTabOption<PlayerFriendsTab>[] = [
    { value: 'list', label: getTexts('GAME_FRIENDS_TAB_LIST') },
    { value: 'requests', label: getTexts('GAME_FRIENDS_TAB_REQUESTS') },
    { value: 'add', label: getTexts('GAME_FRIENDS_TAB_ADD') }
  ]
  const tabs: GameTabOption<'me' | 'friends'>[] = [
    { value: 'me', label: getTexts('GAME_PLAYER_PROFILE_TAB_ME') },
    { value: 'friends', label: getTexts('GAME_PLAYER_PROFILE_TAB_FRIENDS') }
  ]

  return (
    <section
      className="player-profile-screen game-screen-surface"
      aria-label={getTexts('GAME_PLAYER_PROFILE_LABEL')}
    >
      <header className="player-profile-screen-header">
        <GameTabs
          activeTab={activeTab}
          tabs={tabs}
          ariaLabel={getTexts('GAME_PLAYER_PROFILE_LABEL')}
          onChange={setActiveTab}
        />
        {activeTab === 'friends' && (
          <div className="player-profile-screen-subtabs">
            <GameTabs
              activeTab={activeFriendsTab}
              tabs={friendsTabs}
              ariaLabel={getTexts('GAME_FRIENDS_TABS_LABEL')}
              onChange={setActiveFriendsTab}
            />
          </div>
        )}
      </header>
      <GameTabsCarousel
        activeTab={activeTab}
        tabs={tabs}
        ariaLabel={getTexts('GAME_PLAYER_PROFILE_LABEL')}
        onChange={setActiveTab}
        pageClassName="player-profile-screen-tab-panel game-screen-tab-panel"
        content={{
          me: (
            <div className="player-profile-screen-content">
              <PlayerProfileIdentity
                name={name}
                onRename={onRenamePlayerName}
              />
              <PlayerProfileActivity
                experience={experience}
                digitalEnergy={digitalEnergy}
                codeFragments={codeFragments}
                discoveredPatternsCount={discoveredPatternsCount}
                statistics={statistics}
                dailyStreaks={dailyStreaks}
              />
            </div>
          ),
          friends: (
            <PlayerProfileFriends
              activeTab={activeFriendsTab}
              onTabChange={setActiveFriendsTab}
              onToast={onToast}
            />
          )
        }}
      />
      <GameScreenBackButton
        ariaLabel={getTexts('GAME_CLOSE_MENU')}
        onClick={onClose}
      />
    </section>
  )
}

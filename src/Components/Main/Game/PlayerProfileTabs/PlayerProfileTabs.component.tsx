import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerProfileTabs.style.css'

type PlayerProfileTabsProps = {
  activeTab: 'me' | 'friends'
  onChange: (tab: 'me' | 'friends') => void
}

export const PlayerProfileTabs: FC<PlayerProfileTabsProps> = ({
  activeTab,
  onChange
}) => (
  <header className="player-profile-tabs" role="tablist">
    <Button
      type="button"
      role="tab"
      aria-selected={activeTab === 'me'}
      className={
        activeTab === 'me'
          ? 'player-profile-tab player-profile-tab-active'
          : 'player-profile-tab'
      }
      onClick={() => onChange('me')}
    >
      {getTexts('GAME_PLAYER_PROFILE_TAB_ME')}
    </Button>
    <span className="player-profile-tabs-separator" aria-hidden="true" />
    <Button
      type="button"
      role="tab"
      aria-selected={activeTab === 'friends'}
      className={
        activeTab === 'friends'
          ? 'player-profile-tab player-profile-tab-active'
          : 'player-profile-tab'
      }
      onClick={() => onChange('friends')}
    >
      {getTexts('GAME_PLAYER_PROFILE_TAB_FRIENDS')}
    </Button>
  </header>
)

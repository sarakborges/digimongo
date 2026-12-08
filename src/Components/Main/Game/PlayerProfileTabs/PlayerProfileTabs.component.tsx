import { Button } from '../../../../DesignSystem/Button'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerProfileTabs.style.css'

export type PlayerProfileTab = 'me' | 'friends'

type PlayerProfileTabsProps = {
  activeTab: PlayerProfileTab
  onChange: (tab: PlayerProfileTab) => void
}

export function PlayerProfileTabs({
  activeTab,
  onChange
}: PlayerProfileTabsProps) {
  return (
    <header className="player-profile-screen-tabs" role="tablist">
      <Button
        type="button"
        role="tab"
        aria-selected={activeTab === 'me'}
        className={
          activeTab === 'me'
            ? 'player-profile-screen-tab player-profile-screen-tab-active'
            : 'player-profile-screen-tab'
        }
        onClick={() => onChange('me')}
      >
        {getTexts('GAME_PLAYER_PROFILE_TAB_ME')}
      </Button>
      <span
        className="player-profile-screen-tab-separator"
        aria-hidden="true"
      />
      <Button
        type="button"
        role="tab"
        aria-selected={activeTab === 'friends'}
        className={
          activeTab === 'friends'
            ? 'player-profile-screen-tab player-profile-screen-tab-active'
            : 'player-profile-screen-tab'
        }
        onClick={() => onChange('friends')}
      >
        {getTexts('GAME_PLAYER_PROFILE_TAB_FRIENDS')}
      </Button>
    </header>
  )
}

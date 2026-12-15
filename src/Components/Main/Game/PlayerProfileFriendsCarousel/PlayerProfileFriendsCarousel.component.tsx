import type { ReactNode } from 'react'

import type { PlayerFriendsTab } from '../../../../Types'

import { PLAYER_FRIENDS_TABS } from '../../../../Constants/Friends.constants'

import { usePlayerFriendsCarousel } from '../../../../Helpers/Systems/Friends'

import './PlayerProfileFriendsCarousel.style.css'

type PlayerProfileFriendsCarouselProps = {
  activeTab: PlayerFriendsTab
  content: Record<PlayerFriendsTab, ReactNode>
  onChange: (tab: PlayerFriendsTab) => void
}

export function PlayerProfileFriendsCarousel({
  activeTab,
  content,
  onChange
}: PlayerProfileFriendsCarouselProps) {
  const activeIndex = PLAYER_FRIENDS_TABS.indexOf(activeTab)
  const previousTab = PLAYER_FRIENDS_TABS[activeIndex - 1]
  const nextTab = PLAYER_FRIENDS_TABS[activeIndex + 1]
  const carousel = usePlayerFriendsCarousel({
    canNavigatePrevious: previousTab !== undefined,
    canNavigateNext: nextTab !== undefined,
    onNavigate: (direction) => {
      const next = PLAYER_FRIENDS_TABS[activeIndex + direction]
      if (next) onChange(next)
    }
  })
  const pageClass = 'player-profile-friends-carousel-page'

  return (
    <div
      className="player-profile-friends-carousel"
      onPointerDown={carousel.handlePointerDown}
      onPointerMove={carousel.handlePointerMove}
      onPointerUp={carousel.handlePointerUp}
      onPointerCancel={carousel.handlePointerCancel}
    >
      {previousTab && (
        <div
          className={
            pageClass +
            ' ' +
            pageClass +
            '-previous ' +
            carousel.interactionClass
          }
          style={carousel.pageStyle}
          aria-hidden="true"
        >
          {content[previousTab]}
        </div>
      )}
      <div
        className={
          pageClass + ' ' + pageClass + '-current ' + carousel.interactionClass
        }
        style={carousel.pageStyle}
        onTransitionEnd={carousel.handleTransitionEnd}
        role="tabpanel"
      >
        {content[activeTab]}
      </div>
      {nextTab && (
        <div
          className={
            pageClass + ' ' + pageClass + '-next ' + carousel.interactionClass
          }
          style={carousel.pageStyle}
          aria-hidden="true"
        >
          {content[nextTab]}
        </div>
      )}
    </div>
  )
}

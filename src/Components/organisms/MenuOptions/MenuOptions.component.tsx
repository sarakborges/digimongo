import {
  FaBookOpen,
  FaBoxOpen,
  FaFlask,
  FaLayerGroup,
  FaRightFromBracket
} from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import { MenuOption } from '@/Components/molecules/MenuOption/Index'
import '@/Components/organisms/MenuOptions/MenuOptions.style.css'
import type { MenuOptionsProps } from '@/Components/organisms/MenuOptions/MenuOptions.type'

export function MenuOptions({ onOpenLogout }: MenuOptionsProps) {
  const handleOpenCollection = useGameNavigationStore(
    (state) => state.handleOpenCollection
  )
  const handleOpenInventory = useGameNavigationStore(
    (state) => state.handleOpenInventory
  )
  const handleOpenEncyclopedia = useGameNavigationStore(
    (state) => state.handleOpenEncyclopedia
  )
  const handleOpenResearch = useGameNavigationStore(
    (state) => state.handleOpenResearch
  )
  const options = [
    {
      title: getTexts('GAME_MENU_DIGIMONS_TITLE'),
      description: getTexts('GAME_MENU_DIGIMONS_DESCRIPTION'),
      icon: <FaLayerGroup aria-hidden="true" />,
      onClick: handleOpenCollection
    },
    {
      title: getTexts('GAME_MENU_INVENTORY_TITLE'),
      description: getTexts('GAME_MENU_INVENTORY_DESCRIPTION'),
      icon: <FaBoxOpen aria-hidden="true" />,
      onClick: handleOpenInventory
    },
    {
      title: getTexts('GAME_MENU_ENCYCLOPEDIA_TITLE'),
      description: getTexts('GAME_MENU_ENCYCLOPEDIA_DESCRIPTION'),
      icon: <FaBookOpen aria-hidden="true" />,
      onClick: handleOpenEncyclopedia
    },
    {
      title: getTexts('GAME_MENU_RESEARCH_TITLE'),
      description: getTexts('GAME_MENU_RESEARCH_DESCRIPTION'),
      icon: <FaFlask aria-hidden="true" />,
      onClick: handleOpenResearch
    }
  ]

  return (
    <div className="main-menu-screen-options">
      <div className="main-menu-screen-options-links">
        {options.map((option) => (
          <MenuOption key={option.title} {...option} />
        ))}
      </div>
      <div className="main-menu-screen-options-footer">
        <MenuOption
          title={getTexts('GAME_MENU_LOGOUT_TITLE')}
          description={getTexts('GAME_MENU_LOGOUT_DESCRIPTION')}
          icon={<FaRightFromBracket aria-hidden="true" />}
          onClick={onOpenLogout}
        />
      </div>
    </div>
  )
}

import { FaBolt, FaMicrochip } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './InventoryResources.style.css'

type InventoryResourcesProps = {
  digitalEnergy: number
  codeFragments: number
  displayFormat: 'table' | 'list'
}

export function InventoryResources({
  digitalEnergy,
  codeFragments,
  displayFormat
}: InventoryResourcesProps) {
  const resources = [
    {
      id: 'digital-energy',
      label: getTexts('GAME_PLAYER_PROFILE_DIGITAL_ENERGY_LABEL'),
      description: getTexts('GAME_INVENTORY_DIGITAL_ENERGY_DESCRIPTION'),
      quantity: digitalEnergy,
      icon: <FaBolt aria-hidden="true" />
    },
    {
      id: 'code-fragments',
      label: getTexts('GAME_PLAYER_PROFILE_CODE_FRAGMENTS_LABEL'),
      description: getTexts('GAME_INVENTORY_CODE_FRAGMENTS_DESCRIPTION'),
      quantity: codeFragments,
      icon: <FaMicrochip aria-hidden="true" />
    }
  ]

  return (
    <section className="inventory-resources">
      <h2>{getTexts('GAME_INVENTORY_RESOURCES_TITLE')}</h2>
      <ul
        className={
          displayFormat === 'table' ? 'inventory-resources-table' : ''
        }
      >
        {resources.map((resource) => (
          <li key={resource.id}>
            <span className="inventory-resources-icon">{resource.icon}</span>
            <div className="inventory-resources-copy">
              <strong>{resource.label}</strong>
              <span>{resource.description}</span>
            </div>
            <b>{resource.quantity.toLocaleString()}</b>
          </li>
        ))}
      </ul>
    </section>
  )
}

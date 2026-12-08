import { Button } from '../../../../DesignSystem/Button'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'

import './DigimonCollectionTabs.style.css'

type DigimonCollectionTabsProps = {
  activeTab: 'digimons' | 'digitamas'
  collectionCount: number
  digitamaCount: number
  onChange: (tab: 'digimons' | 'digitamas') => void
}

export function DigimonCollectionTabs({
  activeTab,
  collectionCount,
  digitamaCount,
  onChange
}: DigimonCollectionTabsProps) {
  return (
    <header className="digimon-collection-screen-header">
      <div className="digimon-collection-screen-heading">
        <div className="digimon-collection-screen-tabs" role="tablist">
          <Button
            type="button"
            role="tab"
            aria-selected={activeTab === 'digimons'}
            className={
              activeTab === 'digimons'
                ? 'digimon-collection-screen-tab digimon-collection-screen-tab-active'
                : 'digimon-collection-screen-tab'
            }
            onClick={() => onChange('digimons')}
          >
            <span className="digimon-collection-screen-tab-title">
              {getTexts('GAME_COLLECTION_TITLE')}
            </span>
            <span className="digimon-collection-screen-tab-subtitle">
              {getTexts('GAME_COLLECTION_CAPTURED_COUNT', {
                '{{COUNT}}': collectionCount.toLocaleString(getTextLocale())
              })}
            </span>
          </Button>
          <span
            className="digimon-collection-screen-tab-separator"
            aria-hidden="true"
          />
          <Button
            type="button"
            role="tab"
            aria-selected={activeTab === 'digitamas'}
            className={
              activeTab === 'digitamas'
                ? 'digimon-collection-screen-tab digimon-collection-screen-tab-active'
                : 'digimon-collection-screen-tab'
            }
            onClick={() => onChange('digitamas')}
          >
            <span className="digimon-collection-screen-tab-title">
              {getTexts('GAME_COLLECTION_DIGITAMAS_TITLE')}
            </span>
            <span className="digimon-collection-screen-tab-subtitle">
              {getTexts('GAME_COLLECTION_DIGITAMA_FOUND_COUNT', {
                '{{COUNT}}': digitamaCount.toLocaleString(getTextLocale())
              })}
            </span>
          </Button>
        </div>
      </div>
    </header>
  )
}

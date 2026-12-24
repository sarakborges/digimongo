import { DigimonCatalogEntry } from './DigimonCatalogEntry.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigimonCatalogEntry/DigimonCatalogEntry',
  component: DigimonCatalogEntry,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCatalogEntry>

export default meta
type Story = StoryObj<typeof meta>

export const List: Story = {
  args: {
    layout: 'list',
    artworkSrc: '/digimons/agumon.png',
    name: 'Agumon',
    metadata: 'Rookie',
    ariaLabel: 'Open Agumon',
    onSelect: () => undefined
  }
}

export const Grid: Story = {
  args: {
    layout: 'grid',
    artworkSrc: '/digimons/agumon.png',
    name: 'Agumon',
    metadata: 'Rookie',
    ariaLabel: 'Open Agumon',
    onSelect: () => undefined
  }
}

export const CollectionGrid: Story = {
  args: {
    layout: 'grid',
    artworkSrc: '/digimons/agumon.png',
    name: 'Agumon',
    metadata: 'CP 125',
    metadataPosition: 'above-artwork',
    variant: 'collection',
    ariaLabel: 'Open Agumon with 125 CP',
    onSelect: () => undefined
  }
}

import { DigimonDetailsDialogs } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const dialogs = {
  nicknameOpen: true,
  decomposeOpen: false,
  nickname: 'Agumon',
  setNickname: () => undefined,
  openNickname: () => undefined,
  cancelNickname: () => undefined,
  saveNickname: async () => undefined,
  retryNicknameSave: async () => undefined,
  nicknameIsSaving: false,
  nicknameHasError: false,
  openDecompose: () => undefined,
  cancelDecompose: () => undefined,
  confirmDecompose: async () => undefined,
  retryDecompose: async () => undefined,
  decomposeIsSaving: false,
  decomposeHasError: false
}

const meta = {
  title: 'Components/organisms/DigimonDetailsDialogs',
  component: DigimonDetailsDialogs,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsDialogs>

export default meta
type Story = StoryObj<typeof meta>

export const NicknameOpen: Story = {
  args: {
    displayName: 'Agumon',
    dialogs
  }
}

export const DecomposeOpen: Story = {
  args: {
    displayName: 'Agumon',
    dialogs: {
      ...dialogs,
      nicknameOpen: false,
      decomposeOpen: true
    }
  }
}

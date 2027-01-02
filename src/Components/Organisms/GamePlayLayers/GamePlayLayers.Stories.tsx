import { GamePlayLayers } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const noop = () => undefined
const asyncNoop = async () => undefined

const meta = {
  title: 'Components/organisms/GamePlayLayers',
  component: GamePlayLayers,
  tags: ['autodocs']
} satisfies Meta<typeof GamePlayLayers>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    isMapActive: false,
    world: {
      map: { handleJoystickInput: noop },
      capture: {
        pendingSpeciesId: null,
        lastCaptureRewards: {
          digitalEnergy: 0,
          speciesCode: 0,
          fieldCodes: [],
          attributeCodes: [],
          codeFragments: 0,
          patternDiscovered: false,
          experience: 0,
          firstSpeciesBonus: 0,
          dailyBonus: 0,
          noErrorsBonus: 0
        },
        captureSaveError: null,
        retryCaptureSave: asyncNoop,
        isSavingCapture: false,
        handleCaptureSuccess: asyncNoop,
        handleCaptureFlee: async () => true,
        handleCaptureExit: noop,
        handleCaptureSuccessAction: noop,
        captureFlashVisible: false,
        handleCaptureFlashEnd: noop
      }
    }
  }
}

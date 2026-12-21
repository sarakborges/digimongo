import { type ReactNode, useState } from 'react'

import type { Preview } from '@storybook/react-vite'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import '../src/Assets/main.css'
import 'maplibre-gl/dist/maplibre-gl.css'

function StoryQueryProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: false,
            staleTime: Infinity
          },
          mutations: {
            retry: false
          }
        }
      })
  )

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

const preview: Preview = {
  decorators: [
    (Story) => (
      <StoryQueryProvider>
        <Story />
      </StoryQueryProvider>
    )
  ],
  parameters: {
    layout: 'fullscreen',
    controls: {
      expanded: true,
      sort: 'requiredFirst'
    },
    actions: {
      argTypesRegex: '^on[A-Z].*'
    },
    viewport: {
      viewports: {
        gamePortrait: {
          name: 'Game portrait (360 × 640)',
          styles: { width: '360px', height: '640px' },
          type: 'mobile'
        },
        gameCompact: {
          name: 'Compact game (320 × 640)',
          styles: { width: '320px', height: '640px' },
          type: 'mobile'
        }
      }
    }
  },
  tags: ['autodocs']
}

export default preview

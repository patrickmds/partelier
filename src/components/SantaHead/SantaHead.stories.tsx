import type { Meta, StoryObj } from '@storybook/react-vite'

import { SantaHead } from './SantaHead'

const meta: Meta<typeof SantaHead> = {
  title: 'Components/SantaHead',
  component: SantaHead,
}

export default meta
type Story = StoryObj<typeof SantaHead>

export const Default: Story = {}

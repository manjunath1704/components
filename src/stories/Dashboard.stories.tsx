import type { Meta, StoryObj } from "@storybook/react-vite"

import { Dashboard } from "@/components/dashboard"

const meta = {
  title: "Dashboard",
  component: Dashboard,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    initialPage: {
      control: "radio",
      options: ["overview", "projects", "analytics", "team"],
    },
  },
} satisfies Meta<typeof Dashboard>

export default meta
type Story = StoryObj<typeof meta>

export const Overview: Story = {
  args: {
    initialPage: "overview",
  },
}

export const Projects: Story = {
  args: {
    initialPage: "projects",
  },
}

export const Analytics: Story = {
  args: {
    initialPage: "analytics",
  },
}

export const Team: Story = {
  args: {
    initialPage: "team",
  },
}

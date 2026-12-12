import type { Meta, StoryObj } from "@storybook/react-vite"
import type { ReactNode } from "react"

import {
  AdvancedCharts,
  AreaChartCard,
  BarLineChartCard,
  BubbleChartCard,
  BulletChartCard,
  CandlestickChartCard,
  DualAxisChartCard,
  GaugeChartCard,
  GroupedBarChartCard,
  HeatmapCard,
  HorizontalBarChartCard,
  MultiSeriesChartCard,
  RadarChartCard,
  RangeChartCard,
  ScatterChartCard,
  StackedAreaChartCard,
  StackedBarChartCard,
  TreemapCard,
} from "@/components/charts-advanced"
import { BarChartCard, Charts, DonutChartCard, LineChartCard, PieChartCard } from "@/components/charts"

const meta = {
  title: "Premium/Charts",
  component: Charts,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Charts>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="relative bg-background px-6 py-12 text-foreground md:px-10 lg:px-14">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-32 -top-20 h-[24rem] w-[24rem] rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute -left-40 bottom-[-20%] h-[30rem] w-[30rem] rounded-full bg-accent/20 blur-[150px]" />
      </div>

      <div className="mx-auto max-w-6xl">
        <Charts />
      </div>
    </div>
  ),
}

export const LineChartOnly: Story = {
  render: () => (
    <div className="relative bg-background px-6 py-12 text-foreground md:px-10 lg:px-14">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-32 -top-20 h-[24rem] w-[24rem] rounded-full bg-primary/25 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-4xl">
        <LineChartCard />
      </div>
    </div>
  ),
}

export const BarChartOnly: Story = {
  render: () => (
    <div className="relative bg-background px-6 py-12 text-foreground md:px-10 lg:px-14">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-32 -top-20 h-[24rem] w-[24rem] rounded-full bg-primary/25 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-4xl">
        <BarChartCard />
      </div>
    </div>
  ),
}

export const PieChartOnly: Story = {
  render: () => (
    <div className="relative bg-background px-6 py-12 text-foreground md:px-10 lg:px-14">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-32 -top-20 h-[24rem] w-[24rem] rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute -left-40 bottom-[-20%] h-[30rem] w-[30rem] rounded-full bg-accent/20 blur-[150px]" />
      </div>

      <div className="mx-auto max-w-4xl">
        <PieChartCard />
      </div>
    </div>
  ),
}

export const DonutChartOnly: Story = {
  render: () => (
    <div className="relative bg-background px-6 py-12 text-foreground md:px-10 lg:px-14">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-32 -top-20 h-[24rem] w-[24rem] rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute -left-40 bottom-[-20%] h-[30rem] w-[30rem] rounded-full bg-accent/20 blur-[150px]" />
      </div>

      <div className="mx-auto max-w-4xl">
        <DonutChartCard />
      </div>
    </div>
  ),
}

function frame(children: ReactNode, className = "max-w-4xl") {
  return (
    <div className="relative bg-background px-6 py-12 text-foreground md:px-10 lg:px-14">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-32 -top-20 h-[24rem] w-[24rem] rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute -left-40 bottom-[-20%] h-[30rem] w-[30rem] rounded-full bg-accent/20 blur-[150px]" />
      </div>

      <div className={`mx-auto ${className}`}>{children}</div>
    </div>
  )
}

export const Advanced: Story = {
  render: () => frame(<AdvancedCharts />, "max-w-7xl"),
}

export const ScatterChart: Story = {
  render: () => frame(<ScatterChartCard />),
}

export const BubbleChart: Story = {
  render: () => frame(<BubbleChartCard />),
}

export const AreaChart: Story = {
  render: () => frame(<AreaChartCard />),
}

export const StackedAreaChart: Story = {
  render: () => frame(<StackedAreaChartCard />),
}

export const HorizontalBarChart: Story = {
  render: () => frame(<HorizontalBarChartCard />),
}

export const GroupedBarChart: Story = {
  render: () => frame(<GroupedBarChartCard />),
}

export const StackedBarChart: Story = {
  render: () => frame(<StackedBarChartCard />),
}

export const RadarChart: Story = {
  render: () => frame(<RadarChartCard />),
}

export const Treemap: Story = {
  render: () => frame(<TreemapCard />),
}

export const GaugeChart: Story = {
  render: () => frame(<GaugeChartCard />),
}

export const BulletChart: Story = {
  render: () => frame(<BulletChartCard />),
}

export const Heatmap: Story = {
  render: () => frame(<HeatmapCard />),
}

export const CandlestickChart: Story = {
  render: () => frame(<CandlestickChartCard />),
}

export const BarLineChart: Story = {
  render: () => frame(<BarLineChartCard />),
}

export const DualAxisChart: Story = {
  render: () => frame(<DualAxisChartCard />),
}

export const MultiSeriesChart: Story = {
  render: () => frame(<MultiSeriesChartCard />),
}

export const RangeChart: Story = {
  render: () => frame(<RangeChartCard />),
}

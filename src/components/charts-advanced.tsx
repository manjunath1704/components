import type { ReactNode } from "react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Line,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  Treemap,
  type TreemapNode,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts"

import { cn } from "@/lib/utils"

const palette = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
]

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: "12px",
  color: "var(--foreground)",
}

export type ChartsProps = {
  className?: string
}

function ChartShell({
  eyebrow,
  title,
  description,
  className,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-border/60 bg-card/60 p-6 shadow-[0_26px_70px_-45px_rgba(5,8,20,0.85)] backdrop-blur",
        className
      )}
    >
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {eyebrow}
        </p>
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="mt-6 rounded-2xl border border-border/60 bg-background/50 p-4">
        {children}
      </div>
    </div>
  )
}

function ChartHeader({
  title,
  subtitle,
  legend,
}: {
  title: string
  subtitle: string
  legend?: ReactNode
}) {
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
      {legend}
    </div>
  )
}

const scatterData = [
  { x: 12, y: 34, z: 180, name: "Alpha" },
  { x: 28, y: 52, z: 240, name: "Beta" },
  { x: 45, y: 41, z: 320, name: "Gamma" },
  { x: 63, y: 68, z: 210, name: "Delta" },
  { x: 78, y: 55, z: 280, name: "Epsilon" },
  { x: 88, y: 82, z: 360, name: "Zeta" },
  { x: 34, y: 72, z: 190, name: "Eta" },
  { x: 57, y: 30, z: 260, name: "Theta" },
]

const bubbleSeries = [
  {
    name: "Design",
    data: scatterData.slice(0, 4).map((d) => ({ x: d.x, y: d.y, z: d.z })),
    fill: palette[0],
  },
  {
    name: "Engineering",
    data: scatterData.slice(4).map((d) => ({ x: d.x, y: d.y, z: d.z })),
    fill: palette[1],
  },
]

export function ScatterChartCard({ className }: ChartsProps) {
  return (
    <ChartShell
      eyebrow="Scatter plot"
      title="Impact vs effort"
      description="Initiatives positioned by effort and expected impact."
      className={className}
    >
      <ChartHeader
        title="Impact vs effort"
        subtitle="Bubble size = projected revenue"
        legend={
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {bubbleSeries.map((s) => (
              <span key={s.name} className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: s.fill }}
                />
                {s.name}
              </span>
            ))}
          </div>
        }
      />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis
              type="number"
              dataKey="x"
              name="Effort"
              stroke="var(--muted-foreground)"
            />
            <YAxis
              type="number"
              dataKey="y"
              name="Impact"
              stroke="var(--muted-foreground)"
            />
            <Tooltip contentStyle={tooltipStyle} cursor={{ strokeDasharray: "3 3" }} />
            {bubbleSeries.map((s) => (
              <Scatter key={s.name} name={s.name} data={s.data} fill={s.fill} />
            ))}
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  )
}

export function BubbleChartCard({ className }: ChartsProps) {
  return (
    <ChartShell
      eyebrow="Bubble chart"
      title="Revenue vs adoption"
      description="Client segments sized by contract value."
      className={className}
    >
      <ChartHeader
        title="Revenue vs adoption"
        subtitle="Size = annual contract value"
      />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis
              type="number"
              dataKey="x"
              name="Adoption"
              stroke="var(--muted-foreground)"
            />
            <YAxis
              type="number"
              dataKey="y"
              name="Revenue"
              stroke="var(--muted-foreground)"
            />
            <ZAxis
              type="number"
              dataKey="z"
              range={[60, 400]}
              name="ACV"
            />
            <Tooltip contentStyle={tooltipStyle} cursor={{ strokeDasharray: "3 3" }} />
            <Scatter
              name="Segments"
              data={scatterData}
              fill={palette[2]}
              fillOpacity={0.75}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  )
}

const areaData = [
  { name: "W1", revenue: 42, cost: 30 },
  { name: "W2", revenue: 48, cost: 33 },
  { name: "W3", revenue: 45, cost: 31 },
  { name: "W4", revenue: 58, cost: 36 },
  { name: "W5", revenue: 63, cost: 38 },
  { name: "W6", revenue: 71, cost: 40 },
  { name: "W7", revenue: 78, cost: 42 },
  { name: "W8", revenue: 84, cost: 44 },
]

export function AreaChartCard({ className }: ChartsProps) {
  return (
    <ChartShell
      eyebrow="Area chart"
      title="Revenue vs cost"
      description="Weekly revenue against operating cost."
      className={className}
    >
      <ChartHeader title="Revenue vs cost" subtitle="Trailing 8 weeks" />
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={areaData}>
            <defs>
              <linearGradient id="areaRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.5} />
                <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="areaCost" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--chart-4)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="var(--chart-4)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip contentStyle={tooltipStyle} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="var(--chart-1)"
              strokeWidth={2.5}
              fill="url(#areaRevenue)"
            />
            <Area
              type="monotone"
              dataKey="cost"
              stroke="var(--chart-4)"
              strokeWidth={2}
              fill="url(#areaCost)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  )
}

const stackedAreaData = [
  { name: "Q1", product: 34, services: 22, licensing: 12 },
  { name: "Q2", product: 40, services: 26, licensing: 15 },
  { name: "Q3", product: 38, services: 31, licensing: 18 },
  { name: "Q4", product: 47, services: 34, licensing: 21 },
  { name: "Q5", product: 55, services: 38, licensing: 24 },
  { name: "Q6", product: 62, services: 41, licensing: 27 },
]

export function StackedAreaChartCard({ className }: ChartsProps) {
  return (
    <ChartShell
      eyebrow="Stacked area"
      title="Revenue by stream"
      description="Product, services, and licensing contributions."
      className={className}
    >
      <ChartHeader title="Revenue by stream" subtitle="Trailing 6 quarters" />
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={stackedAreaData}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip contentStyle={tooltipStyle} />
            <Area
              type="monotone"
              dataKey="product"
              stackId="1"
              stroke={palette[0]}
              fill={palette[0]}
              fillOpacity={0.75}
            />
            <Area
              type="monotone"
              dataKey="services"
              stackId="1"
              stroke={palette[1]}
              fill={palette[1]}
              fillOpacity={0.75}
            />
            <Area
              type="monotone"
              dataKey="licensing"
              stackId="1"
              stroke={palette[2]}
              fill={palette[2]}
              fillOpacity={0.75}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  )
}

const horizontalBarData = [
  { name: "Strategy", thisQ: 64, lastQ: 48 },
  { name: "Design", thisQ: 82, lastQ: 70 },
  { name: "Engineering", thisQ: 58, lastQ: 61 },
  { name: "Marketing", thisQ: 45, lastQ: 39 },
  { name: "Support", thisQ: 71, lastQ: 66 },
]

export function HorizontalBarChartCard({ className }: ChartsProps) {
  return (
    <ChartShell
      eyebrow="Horizontal bar"
      title="Output by team"
      description="Completed work items per discipline."
      className={className}
    >
      <ChartHeader title="Output by team" subtitle="This quarter vs last" />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={horizontalBarData}
            layout="vertical"
            margin={{ left: 8 }}
          >
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" stroke="var(--muted-foreground)" />
            <YAxis
              type="category"
              dataKey="name"
              stroke="var(--muted-foreground)"
              width={90}
            />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)", fillOpacity: 0.4 }} />
            <Bar dataKey="thisQ" name="This quarter" fill={palette[0]} radius={[0, 8, 8, 0]} />
            <Bar dataKey="lastQ" name="Last quarter" fill={palette[3]} radius={[0, 8, 8, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  )
}

const groupedBarData = [
  { name: "Jan", acquired: 24, activated: 18, retained: 15 },
  { name: "Feb", acquired: 28, activated: 22, retained: 19 },
  { name: "Mar", acquired: 31, activated: 26, retained: 22 },
  { name: "Apr", acquired: 35, activated: 29, retained: 25 },
  { name: "May", acquired: 39, activated: 33, retained: 28 },
  { name: "Jun", acquired: 44, activated: 37, retained: 31 },
]

export function GroupedBarChartCard({ className }: ChartsProps) {
  return (
    <ChartShell
      eyebrow="Grouped bar"
      title="Funnel by month"
      description="Acquired, activated, and retained users."
      className={className}
    >
      <ChartHeader title="Funnel by month" subtitle="Trailing 6 months" />
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={groupedBarData}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)", fillOpacity: 0.4 }} />
            <Bar dataKey="acquired" name="Acquired" fill={palette[0]} radius={[6, 6, 0, 0]} />
            <Bar dataKey="activated" name="Activated" fill={palette[1]} radius={[6, 6, 0, 0]} />
            <Bar dataKey="retained" name="Retained" fill={palette[2]} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  )
}

const stackedBarData = [
  { name: "W1", design: 12, build: 18, review: 8 },
  { name: "W2", design: 14, build: 20, review: 9 },
  { name: "W3", design: 11, build: 22, review: 10 },
  { name: "W4", design: 16, build: 24, review: 11 },
  { name: "W5", design: 15, build: 26, review: 12 },
  { name: "W6", design: 18, build: 28, review: 13 },
]

export function StackedBarChartCard({ className }: ChartsProps) {
  return (
    <ChartShell
      eyebrow="Stacked bar"
      title="Hours by phase"
      description="Design, build, and review time per week."
      className={className}
    >
      <ChartHeader title="Hours by phase" subtitle="Trailing 6 weeks" />
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={stackedBarData}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)", fillOpacity: 0.4 }} />
            <Bar dataKey="design" name="Design" stackId="1" fill={palette[0]} />
            <Bar dataKey="build" name="Build" stackId="1" fill={palette[1]} />
            <Bar dataKey="review" name="Review" stackId="1" fill={palette[2]} radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  )
}

const radarData = [
  { subject: "Quality", A: 86, B: 70 },
  { subject: "Speed", A: 74, B: 82 },
  { subject: "Cost", A: 62, B: 78 },
  { subject: "Coverage", A: 90, B: 64 },
  { subject: "UX", A: 78, B: 88 },
  { subject: "Support", A: 68, B: 72 },
]

export function RadarChartCard({ className }: ChartsProps) {
  return (
    <ChartShell
      eyebrow="Radar chart"
      title="Capability comparison"
      description="This quarter vs last quarter across dimensions."
      className={className}
    >
      <ChartHeader
        title="Capability comparison"
        subtitle="Score out of 100"
        legend={
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: palette[0] }} />
              This quarter
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: palette[3] }} />
              Last quarter
            </span>
          </div>
        }
      />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData} outerRadius="72%">
            <PolarGrid stroke="var(--border)" />
            <PolarAngleAxis dataKey="subject" stroke="var(--muted-foreground)" fontSize={11} />
            <PolarRadiusAxis stroke="var(--muted-foreground)" fontSize={10} />
            <Tooltip contentStyle={tooltipStyle} />
            <Radar
              name="This quarter"
              dataKey="A"
              stroke={palette[0]}
              fill={palette[0]}
              fillOpacity={0.25}
            />
            <Radar
              name="Last quarter"
              dataKey="B"
              stroke={palette[3]}
              fill={palette[3]}
              fillOpacity={0.2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  )
}

const treemapData = [
  { name: "Design", size: 420 },
  { name: "Engineering", size: 860 },
  { name: "Product", size: 380 },
  { name: "Marketing", size: 240 },
  { name: "Support", size: 180 },
  { name: "Data", size: 310 },
  { name: "QA", size: 150 },
  { name: "DevOps", size: 200 },
  { name: "Research", size: 120 },
  { name: "Content", size: 90 },
]

export function TreemapCard({ className }: ChartsProps) {
  return (
    <ChartShell
      eyebrow="Treemap"
      title="Budget allocation"
      description="Spend distribution across departments."
      className={className}
    >
      <ChartHeader title="Budget allocation" subtitle="FY 2026 plan" />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <Treemap
            data={treemapData}
            dataKey="size"
            nameKey="name"
            stroke="var(--background)"
            content={TreemapContent}
          />
        </ResponsiveContainer>
      </div>
    </ChartShell>
  )
}

function TreemapContent(node: TreemapNode) {
  const { x, y, width, height, name, value, index } = node
  if (width < 40 || height < 24) return <g />
  const fill = palette[index % palette.length]
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill={fill} rx={6} />
      <text
        x={x + 8}
        y={y + 18}
        fill="var(--primary-foreground)"
        fontSize={12}
        fontWeight={600}
      >
        {name}
      </text>
      {height > 44 ? (
        <text x={x + 8} y={y + 36} fill="var(--primary-foreground)" fontSize={10} opacity={0.8}>
          {value}
        </text>
      ) : null}
    </g>
  )
}

const gaugeData = { value: 78, label: "Client satisfaction", target: 90 }

export function GaugeChartCard({ className }: ChartsProps) {
  const { value, label, target } = gaugeData
  return (
    <ChartShell
      eyebrow="Gauge"
      title="Satisfaction score"
      description="Current score against the quarterly target."
      className={className}
    >
      <ChartHeader title="Satisfaction score" subtitle={`Target: ${target}`} />
      <div className="flex h-56 flex-col items-center justify-center">
        <svg viewBox="0 0 220 130" className="w-full max-w-[260px]">
          <path
            d="M 30 110 A 80 80 0 0 1 190 110"
            fill="none"
            stroke="var(--muted)"
            strokeWidth={14}
            strokeLinecap="round"
          />
          <path
            d="M 30 110 A 80 80 0 0 1 190 110"
            fill="none"
            stroke={value >= target ? "var(--chart-2)" : "var(--chart-1)"}
            strokeWidth={14}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${value} 100`}
          />
          <text
            x="110"
            y="88"
            textAnchor="middle"
            fill="var(--foreground)"
            fontSize="34"
            fontWeight="700"
          >
            {value}
          </text>
          <text
            x="110"
            y="108"
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize="11"
          >
            out of 100
          </text>
        </svg>
        <p className="mt-2 text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground">
          {target - value} points to target
        </p>
      </div>
    </ChartShell>
  )
}

const bulletMetrics = [
  { label: "Revenue", value: 82, target: 90, comparative: 70 },
  { label: "Retention", value: 64, target: 80, comparative: 58 },
  { label: "Delivery", value: 91, target: 95, comparative: 84 },
]

export function BulletChartCard({ className }: ChartsProps) {
  return (
    <ChartShell
      eyebrow="Bullet chart"
      title="Goal progress"
      description="Actual vs target with prior-period baseline."
      className={className}
    >
      <ChartHeader title="Goal progress" subtitle="Percent of target" />
      <div className="space-y-5">
        {bulletMetrics.map((metric) => (
          <div key={metric.label}>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium">{metric.label}</span>
              <span className="text-muted-foreground">
                {metric.value}% / {metric.target}%
              </span>
            </div>
            <div className="relative h-3 rounded-full bg-muted">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-foreground/15"
                style={{ width: `${metric.comparative}%` }}
              />
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-primary"
                style={{ width: `${metric.value}%` }}
              />
              <div
                className="absolute inset-y-[-3px] w-0.5 rounded-full bg-foreground"
                style={{ left: `${metric.target}%` }}
                title={`Target ${metric.target}%`}
              />
            </div>
          </div>
        ))}
        <div className="flex flex-wrap gap-4 pt-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-6 rounded-full bg-primary" /> Actual
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-6 rounded-full bg-foreground/15" /> Last period
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-0.5 bg-foreground" /> Target
          </span>
        </div>
      </div>
    </ChartShell>
  )
}

const heatmapRows = ["Mon", "Tue", "Wed", "Thu", "Fri"]
const heatmapWeeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"]
const heatmapValues = heatmapRows.map((_, row) =>
  heatmapWeeks.map((_, col) => {
    const wave = Math.sin((row + 1) * 0.9) * Math.cos((col + 1) * 0.6)
    return Math.round(20 + wave * 30 + ((row * 7 + col * 13) % 25))
  })
)

export function HeatmapCard({ className }: ChartsProps) {
  const max = Math.max(...heatmapValues.flat())
  return (
    <ChartShell
      eyebrow="Heatmap"
      title="Activity by day"
      description="Task completions across the last 12 weeks."
      className={className}
    >
      <ChartHeader title="Activity by day" subtitle="Darker = more activity" />
      <div className="overflow-x-auto">
        <div className="min-w-[420px]">
          <div className="mb-2 grid grid-cols-[2.5rem_repeat(12,1fr)] gap-1 text-[10px] text-muted-foreground">
            <span />
            {heatmapWeeks.map((week) => (
              <span key={week} className="text-center">
                {week}
              </span>
            ))}
          </div>
          <div className="space-y-1">
            {heatmapRows.map((day, row) => (
              <div
                key={day}
                className="grid grid-cols-[2.5rem_repeat(12,1fr)] items-center gap-1"
              >
                <span className="text-[10px] text-muted-foreground">{day}</span>
                {heatmapValues[row].map((value, col) => (
                  <div
                    key={col}
                    title={`${day} · ${heatmapWeeks[col]}: ${value} tasks`}
                    className="h-6 rounded-md bg-primary"
                    style={{ opacity: 0.08 + (value / max) * 0.85 }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </ChartShell>
  )
}

const comboData = [
  { name: "Jan", revenue: 42, signups: 320 },
  { name: "Feb", revenue: 48, signups: 410 },
  { name: "Mar", revenue: 45, signups: 380 },
  { name: "Apr", revenue: 58, signups: 520 },
  { name: "May", revenue: 63, signups: 610 },
  { name: "Jun", revenue: 71, signups: 700 },
  { name: "Jul", revenue: 78, signups: 840 },
  { name: "Aug", revenue: 84, signups: 960 },
]

export function BarLineChartCard({ className }: ChartsProps) {
  return (
    <ChartShell
      eyebrow="Bar + line"
      title="Revenue vs signups"
      description="Monthly revenue bars against signup trend line."
      className={className}
    >
      <ChartHeader
        title="Revenue vs signups"
        subtitle="Trailing 8 months"
        legend={
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: palette[0] }} />
              Revenue
            </span>
            <span className="flex items-center gap-2">
              <span className="h-0.5 w-4" style={{ background: palette[3] }} />
              Signups
            </span>
          </div>
        }
      />
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={comboData}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="var(--muted-foreground)" />
            <YAxis yAxisId="left" stroke="var(--muted-foreground)" />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="var(--muted-foreground)"
            />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)", fillOpacity: 0.4 }} />
            <Bar
              yAxisId="left"
              dataKey="revenue"
              name="Revenue"
              fill={palette[0]}
              radius={[6, 6, 0, 0]}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="signups"
              name="Signups"
              stroke={palette[3]}
              strokeWidth={2.5}
              dot={{ r: 3, fill: palette[3] }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  )
}

const dualAxisData = [
  { name: "Q1", mrr: 38, churn: 4.2, nps: 62 },
  { name: "Q2", mrr: 45, churn: 3.8, nps: 66 },
  { name: "Q3", mrr: 52, churn: 3.1, nps: 71 },
  { name: "Q4", mrr: 61, churn: 2.6, nps: 74 },
  { name: "Q5", mrr: 70, churn: 2.2, nps: 78 },
  { name: "Q6", mrr: 82, churn: 1.9, nps: 81 },
]

export function DualAxisChartCard({ className }: ChartsProps) {
  return (
    <ChartShell
      eyebrow="Dual axis"
      title="Growth vs churn"
      description="MRR against churn rate and NPS on separate scales."
      className={className}
    >
      <ChartHeader
        title="Growth vs churn"
        subtitle="Two metrics, independent scales"
        legend={
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="h-0.5 w-4" style={{ background: palette[0] }} />
              MRR ($K)
            </span>
            <span className="flex items-center gap-2">
              <span className="h-0.5 w-4" style={{ background: palette[4] }} />
              Churn %
            </span>
            <span className="flex items-center gap-2">
              <span className="h-0.5 w-4" style={{ background: palette[2] }} />
              NPS
            </span>
          </div>
        }
      />
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={dualAxisData}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="var(--muted-foreground)" />
            <YAxis yAxisId="left" stroke="var(--muted-foreground)" />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="var(--muted-foreground)"
              domain={[0, 100]}
            />
            <Tooltip contentStyle={tooltipStyle} />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="mrr"
              name="MRR ($K)"
              stroke={palette[0]}
              strokeWidth={2.5}
              dot={{ r: 3, fill: palette[0] }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="churn"
              name="Churn %"
              stroke={palette[4]}
              strokeWidth={2}
              strokeDasharray="5 4"
              dot={{ r: 3, fill: palette[4] }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="nps"
              name="NPS"
              stroke={palette[2]}
              strokeWidth={2}
              dot={{ r: 3, fill: palette[2] }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  )
}

const multiSeriesData = [
  { name: "W1", design: 12, build: 18, review: 8, research: 6 },
  { name: "W2", design: 14, build: 20, review: 9, research: 7 },
  { name: "W3", design: 11, build: 22, review: 10, research: 8 },
  { name: "W4", design: 16, build: 24, review: 11, research: 9 },
  { name: "W5", design: 15, build: 26, review: 12, research: 10 },
  { name: "W6", design: 18, build: 28, review: 13, research: 11 },
  { name: "W7", design: 20, build: 30, review: 14, research: 12 },
  { name: "W8", design: 22, build: 32, review: 15, research: 13 },
]

export function MultiSeriesChartCard({ className }: ChartsProps) {
  return (
    <ChartShell
      eyebrow="Multi-series"
      title="Sprint velocity"
      description="Story points completed per discipline each week."
      className={className}
    >
      <ChartHeader
        title="Sprint velocity"
        subtitle="Trailing 8 weeks"
        legend={
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {["Design", "Build", "Review", "Research"].map((label, i) => (
              <span key={label} className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: palette[i] }}
                />
                {label}
              </span>
            ))}
          </div>
        }
      />
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={multiSeriesData}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip contentStyle={tooltipStyle} />
            <Area
              type="monotone"
              dataKey="design"
              name="Design"
              stroke={palette[0]}
              fill={palette[0]}
              fillOpacity={0.15}
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="build"
              name="Build"
              stroke={palette[1]}
              fill={palette[1]}
              fillOpacity={0.15}
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="review"
              name="Review"
              stroke={palette[2]}
              fill={palette[2]}
              fillOpacity={0.15}
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="research"
              name="Research"
              stroke={palette[3]}
              fill={palette[3]}
              fillOpacity={0.15}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  )
}

const rangeData = [
  { name: "Jan", range: [18, 34], avg: 26 },
  { name: "Feb", range: [22, 40], avg: 31 },
  { name: "Mar", range: [19, 38], avg: 28 },
  { name: "Apr", range: [26, 46], avg: 36 },
  { name: "May", range: [30, 52], avg: 41 },
  { name: "Jun", range: [34, 58], avg: 46 },
  { name: "Jul", range: [38, 62], avg: 50 },
  { name: "Aug", range: [42, 70], avg: 56 },
]

export function RangeChartCard({ className }: ChartsProps) {
  return (
    <ChartShell
      eyebrow="Range chart"
      title="Delivery estimate"
      description="Expected range with the projected average."
      className={className}
    >
      <ChartHeader
        title="Delivery estimate"
        subtitle="Min–max range per month"
        legend={
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-4 rounded-sm" style={{ background: `${palette[0]}55` }} />
              Range
            </span>
            <span className="flex items-center gap-2">
              <span className="h-0.5 w-4" style={{ background: palette[3] }} />
              Average
            </span>
          </div>
        }
      />
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={rangeData}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)", fillOpacity: 0.4 }} />
            <Area
              type="monotone"
              dataKey="range"
              stroke="none"
              fill={palette[0]}
              fillOpacity={0.25}
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="avg"
              name="Average"
              stroke={palette[3]}
              strokeWidth={2.5}
              dot={{ r: 3, fill: palette[3] }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  )
}

const candleData = Array.from({ length: 28 }, (_, i) => {
  const base = 120 + Math.sin(i / 3.2) * 18 + i * 0.9
  const open = base
  const close = base + Math.sin(i * 1.6) * 7
  const high = Math.max(open, close) + 3 + (i % 5)
  const low = Math.min(open, close) - 3 - (i % 4)
  return { i, open, high, low, close }
})

const candleMin = Math.min(...candleData.map((c) => c.low))
const candleMax = Math.max(...candleData.map((c) => c.high))
const candleRange = candleMax - candleMin

export function CandlestickChartCard({ className }: ChartsProps) {
  const width = 640
  const height = 220
  const padX = 16
  const padY = 16
  const slot = (width - padX * 2) / candleData.length
  const bodyW = Math.max(4, slot * 0.62)
  const y = (price: number) =>
    padY + (1 - (price - candleMin) / candleRange) * (height - padY * 2)

  return (
    <ChartShell
      eyebrow="Candlestick"
      title="Price movement"
      description="Daily open, high, low, and close for the last month."
      className={className}
    >
      <ChartHeader title="Price movement" subtitle="Nimbus Corp · daily" />
      <div className="h-64">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          {[0.25, 0.5, 0.75].map((f) => (
            <line
              key={f}
              x1={padX}
              x2={width - padX}
              y1={padY + f * (height - padY * 2)}
              y2={padY + f * (height - padY * 2)}
              stroke="var(--border)"
              strokeDasharray="3 3"
            />
          ))}
          {candleData.map((c) => {
            const cx = padX + c.i * slot + slot / 2
            const isUp = c.close >= c.open
            const top = Math.min(y(c.open), y(c.close))
            const bodyH = Math.max(1.5, Math.abs(y(c.open) - y(c.close)))
            return (
              <g key={c.i}>
                <line
                  x1={cx}
                  x2={cx}
                  y1={y(c.high)}
                  y2={y(c.low)}
                  stroke={isUp ? "var(--chart-2)" : "var(--chart-5)"}
                  strokeWidth={1.5}
                />
                <rect
                  x={cx - bodyW / 2}
                  y={top}
                  width={bodyW}
                  height={bodyH}
                  rx={1.5}
                  fill={isUp ? "var(--chart-2)" : "var(--chart-5)"}
                />
              </g>
            )
          })}
        </svg>
      </div>
      <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: "var(--chart-2)" }} />
          Up day
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: "var(--chart-5)" }} />
          Down day
        </span>
      </div>
    </ChartShell>
  )
}

export function AdvancedCharts({ className }: ChartsProps) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-2 xl:grid-cols-3", className)}>
      <ScatterChartCard />
      <BubbleChartCard />
      <AreaChartCard />
      <StackedAreaChartCard />
      <HorizontalBarChartCard />
      <GroupedBarChartCard />
      <StackedBarChartCard />
      <RadarChartCard />
      <TreemapCard />
      <GaugeChartCard />
      <BulletChartCard />
      <HeatmapCard />
      <BarLineChartCard />
      <DualAxisChartCard />
      <MultiSeriesChartCard />
      <RangeChartCard />
      <CandlestickChartCard className="md:col-span-2 xl:col-span-3" />
    </div>
  )
}

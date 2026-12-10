import { BarChartCard, PieChartCard } from "@/components/charts"
import { StatsCards } from "@/components/stats-cards"
import { analyticsKpis } from "@/data/dashboard"

export function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      <StatsCards
        title="Performance snapshot"
        subtitle="Key metrics for the current quarter."
        items={analyticsKpis}
      />

      <div className="grid gap-6 xl:grid-cols-2">
        <BarChartCard />
        <PieChartCard />
      </div>
    </div>
  )
}

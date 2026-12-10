import { ActivityFeed } from "@/components/activity-feed"
import { LineChartCard } from "@/components/charts"
import { StatsCards } from "@/components/stats-cards"
import { activityItems, kpiItems } from "@/data/dashboard"

export function OverviewPage() {
  return (
    <div className="flex flex-col gap-6">
      <StatsCards items={kpiItems} />

      <div className="grid gap-6 xl:grid-cols-5">
        <LineChartCard className="xl:col-span-3" />
        <ActivityFeed
          className="xl:col-span-2"
          title="Recent activity"
          subtitle="Latest updates across your workspace."
          items={activityItems.slice(0, 4)}
        />
      </div>
    </div>
  )
}

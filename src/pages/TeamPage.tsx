import { ActivityFeed } from "@/components/activity-feed"
import { AvatarTeamList } from "@/components/avatar-team-list"
import { StatsCards } from "@/components/stats-cards"
import { activityItems, teamKpis, teamMembers } from "@/data/dashboard"

export function TeamPage() {
  return (
    <div className="flex flex-col gap-6">
      <StatsCards
        title="Team overview"
        subtitle="Headcount, availability, and delivery capacity."
        items={teamKpis}
      />

      <div className="grid gap-6 xl:grid-cols-5">
        <AvatarTeamList
          className="xl:col-span-3"
          title="People"
          subtitle="Key contacts and collaborators."
          members={teamMembers}
        />
        <ActivityFeed
          className="xl:col-span-2"
          title="Team activity"
          subtitle="Recent updates from your people."
          items={activityItems.slice(0, 4)}
        />
      </div>
    </div>
  )
}

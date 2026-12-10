import { useState, type ComponentType } from "react"

import { AppShell } from "@/components/app-shell"
import { navItems } from "@/data/dashboard"
import { AnalyticsPage } from "@/pages/AnalyticsPage"
import { OverviewPage } from "@/pages/OverviewPage"
import { ProjectsPage } from "@/pages/ProjectsPage"
import { TeamPage } from "@/pages/TeamPage"

export type DashboardPageId = "overview" | "projects" | "analytics" | "team"

const pages: Record<DashboardPageId, ComponentType> = {
  overview: OverviewPage,
  projects: ProjectsPage,
  analytics: AnalyticsPage,
  team: TeamPage,
}

export type DashboardProps = {
  initialPage?: DashboardPageId
}

export function Dashboard({ initialPage = "overview" }: DashboardProps) {
  const [activePage, setActivePage] = useState<DashboardPageId>(initialPage)
  const Page = pages[activePage]

  return (
    <AppShell
      brand={{ name: "Nimbus", tagline: "Premium client hub" }}
      user={{ name: "Avery Mason", role: "Design Lead", initials: "AM" }}
      navItems={navItems}
      activeItemId={activePage}
      onNavItemClick={(id) => setActivePage(id as DashboardPageId)}
    >
      <Page />
    </AppShell>
  )
}

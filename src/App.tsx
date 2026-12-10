import { useState, type ComponentType } from "react"

import { AppShell } from "@/components/app-shell"
import { navItems } from "@/data/dashboard"
import { AnalyticsPage } from "@/pages/AnalyticsPage"
import { OverviewPage } from "@/pages/OverviewPage"
import { ProjectsPage } from "@/pages/ProjectsPage"
import { TeamPage } from "@/pages/TeamPage"

const pages: Record<string, ComponentType> = {
  overview: OverviewPage,
  projects: ProjectsPage,
  analytics: AnalyticsPage,
  team: TeamPage,
}

function App() {
  const [activePage, setActivePage] = useState("overview")
  const Page = pages[activePage] ?? OverviewPage

  return (
    <AppShell
      brand={{ name: "Nimbus", tagline: "Premium client hub" }}
      user={{ name: "Avery Mason", role: "Design Lead", initials: "AM" }}
      navItems={navItems}
      activeItemId={activePage}
      onNavItemClick={setActivePage}
    >
      <Page />
    </AppShell>
  )
}

export default App

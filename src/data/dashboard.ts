import type { ActivityItem } from "@/components/activity-feed"
import type { AppShellNavItem } from "@/components/app-shell"
import type { AvatarTeamListProps } from "@/components/avatar-team-list"
import type { DataTableRow } from "@/components/data-table"
import type { StatItem } from "@/components/stats-cards"
import {
  Activity,
  BarChart3,
  CreditCard,
  FolderKanban,
  LayoutGrid,
  Sparkles,
  Users,
} from "lucide-react"

export const navItems: AppShellNavItem[] = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "projects", label: "Projects", icon: FolderKanban, badge: "12" },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "team", label: "Team", icon: Users },
]

export const kpiItems: StatItem[] = [
  {
    id: "mrr",
    label: "Monthly recurring revenue",
    value: "$48.2K",
    icon: CreditCard,
    change: { value: "+8.4%", direction: "up", label: "vs last month" },
  },
  {
    id: "clients",
    label: "Active clients",
    value: "128",
    icon: Users,
    change: { value: "+12", direction: "up", label: "new this quarter" },
  },
  {
    id: "projects",
    label: "Projects in flight",
    value: "34",
    icon: FolderKanban,
    change: { value: "-3", direction: "down", label: "completed this week" },
  },
  {
    id: "delivery",
    label: "Avg. delivery time",
    value: "2.6 days",
    icon: Activity,
    change: { value: "-0.4 days", direction: "up", label: "faster than usual" },
  },
  {
    id: "satisfaction",
    label: "Client satisfaction",
    value: "9.2 / 10",
    icon: Sparkles,
    change: { value: "+0.3", direction: "up", label: "quarter over quarter" },
  },
  {
    id: "tasks",
    label: "Tasks completed",
    value: "1,842",
    icon: BarChart3,
    change: { value: "+18%", direction: "up", label: "vs last sprint" },
  },
]

export const overviewKpis: StatItem[] = kpiItems.slice(0, 3)

export const analyticsKpis: StatItem[] = [
  {
    id: "revenue",
    label: "Quarterly revenue",
    value: "$142K",
    icon: CreditCard,
    change: { value: "+11%", direction: "up", label: "vs last quarter" },
  },
  {
    id: "conversion",
    label: "Lead conversion",
    value: "24.6%",
    icon: Activity,
    change: { value: "+2.1%", direction: "up", label: "vs last quarter" },
  },
  {
    id: "churn",
    label: "Churn rate",
    value: "1.8%",
    icon: Users,
    change: { value: "-0.4%", direction: "up", label: "lower is better" },
  },
]

export const teamKpis: StatItem[] = [
  {
    id: "headcount",
    label: "Team members",
    value: "46",
    icon: Users,
    change: { value: "+4", direction: "up", label: "this quarter" },
  },
  {
    id: "online",
    label: "Online now",
    value: "31",
    icon: Activity,
    change: { value: "68%", direction: "neutral", label: "of the team" },
  },
  {
    id: "capacity",
    label: "Capacity used",
    value: "72%",
    icon: FolderKanban,
    change: { value: "+6%", direction: "down", label: "room for more work" },
  },
]

export const projectRows: DataTableRow[] = [
  {
    id: "row-1",
    client: "Atlas Finance",
    project: "Executive portal",
    owner: "Avery Mason",
    updated: "Today, 2:14 PM",
    revenue: "$48K",
    status: "active",
  },
  {
    id: "row-2",
    client: "Nimbus Health",
    project: "Onboarding refresh",
    owner: "Liam Chen",
    updated: "Yesterday, 4:05 PM",
    revenue: "$32K",
    status: "paused",
  },
  {
    id: "row-3",
    client: "Crescent Labs",
    project: "Quarterly insights",
    owner: "Aria Patel",
    updated: "Mar 22, 2026",
    revenue: "$72K",
    status: "active",
  },
  {
    id: "row-4",
    client: "Northwind Group",
    project: "Delivery analytics",
    owner: "Miles Carter",
    updated: "Mar 19, 2026",
    revenue: "$28K",
    status: "draft",
  },
  {
    id: "row-5",
    client: "Helios Ventures",
    project: "Brand system",
    owner: "Sofia Reyes",
    updated: "Mar 18, 2026",
    revenue: "$54K",
    status: "active",
  },
  {
    id: "row-6",
    client: "Nova Research",
    project: "Product expansion",
    owner: "Noah Kim",
    updated: "Mar 11, 2026",
    revenue: "$39K",
    status: "paused",
  },
  {
    id: "row-7",
    client: "Bluepeak Media",
    project: "Campaign dashboard",
    owner: "Emma Chen",
    updated: "Mar 08, 2026",
    revenue: "$21K",
    status: "draft",
  },
  {
    id: "row-8",
    client: "Summit Retail",
    project: "Loyalty program",
    owner: "Jordan Lee",
    updated: "Mar 02, 2026",
    revenue: "$63K",
    status: "active",
  },
]

export const activityItems: ActivityItem[] = [
  {
    id: "1",
    title: "Prototype approved",
    description: "Atlas Finance signed off on the homepage flow.",
    time: "Today · 10:24 AM",
    highlight: true,
  },
  {
    id: "2",
    title: "New comment",
    description: "Sofia left feedback on the onboarding checklist.",
    time: "Yesterday · 6:12 PM",
  },
  {
    id: "3",
    title: "Invoice paid",
    description: "Helios Ventures settled the March retainer.",
    time: "Mar 28 · 2:05 PM",
  },
  {
    id: "4",
    title: "Milestone reached",
    description: "Crescent Labs completed phase 2 of insights.",
    time: "Mar 26 · 9:40 AM",
  },
  {
    id: "5",
    title: "Team member joined",
    description: "Noah Kim joined the strategy pod.",
    time: "Mar 24 · 11:18 AM",
  },
]

export const teamMembers: AvatarTeamListProps["members"] = [
  {
    id: "1",
    name: "Avery Mason",
    role: "Design Lead",
    email: "avery@nimbus.studio",
    phone: "+1 (415) 555-0182",
    status: "active",
    initials: "AM",
  },
  {
    id: "2",
    name: "Sofia Reyes",
    role: "Client Success",
    email: "sofia@nimbus.studio",
    phone: "+1 (415) 555-0145",
    status: "away",
    initials: "SR",
  },
  {
    id: "3",
    name: "Miles Carter",
    role: "Strategy Director",
    email: "miles@nimbus.studio",
    status: "active",
    initials: "MC",
  },
  {
    id: "4",
    name: "Emma Chen",
    role: "Frontend Engineer",
    email: "emma@nimbus.studio",
    status: "active",
    initials: "EC",
  },
  {
    id: "5",
    name: "Jordan Lee",
    role: "Data Analyst",
    initials: "JL",
    status: "away",
  },
  {
    id: "6",
    name: "Noah Kim",
    role: "Product Manager",
    email: "noah@nimbus.studio",
    initials: "NK",
  },
]

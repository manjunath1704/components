import { DonutChartCard } from "@/components/charts"
import { DataTable } from "@/components/data-table"
import { projectRows } from "@/data/dashboard"

export function ProjectsPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <DataTable
        className="xl:col-span-2"
        rows={projectRows}
        copy={{
          eyebrow: "Client delivery",
          title: "Active engagements",
          description:
            "Review status, owners, and projected revenue across all projects.",
        }}
      />
      <DonutChartCard />
    </div>
  )
}

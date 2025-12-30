"use client";

import {Activity, BarChart3, DollarSign, MousePointerClick,} from "lucide-react";

import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {useSuspenseGlobalInsightsQuery} from "@/hooks/query/useGlobalInsightsQuery";

export default function CampaignStats() {
  const { data } = useSuspenseGlobalInsightsQuery();

  if (!data?.insights) return null;

  const insights = data.insights;

  const stats = [
    {
      title: "Total Campaigns",
      value: insights.total_campaigns,
      icon: BarChart3,
      description: "Across all platforms",
    },
    {
      title: "Active Campaigns",
      value: insights.active_campaigns,
      icon: Activity,
      description:
        insights.total_campaigns > 0
          ? `${((insights.active_campaigns / insights.total_campaigns) * 100).toFixed(1)}% of total`
          : "No campaigns yet",
      color: "text-emerald-500",
    },
    {
      title: "Total Spend",
      value: `$${insights.total_spend.toLocaleString()}`,
      icon: DollarSign,
      description: "Lifetime investment",
    },
    {
      title: "Avg. CTR",
      value: `${insights.avg_ctr.toFixed(2)}%`,
      icon: MousePointerClick,
      description: "Click-through rate",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon
              className={`h-4 w-4 ${stat.color || "text-muted-foreground"}`}
            />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {stat.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

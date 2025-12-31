"use client";

import {
  ChartLineData02Icon,
  CursorPointer01Icon,
  DollarSend02Icon,
  Exchange03Icon,
  MouseRightClick06Icon,
} from "@hugeicons/core-free-icons";
import {HugeiconsIcon} from "@hugeicons/react";
import {useEffect, useState} from "react";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {useSuspenseCampaignInsightsByIdQuery} from "@/hooks/query/useCampaignInsightsQuery";
import {sseEventStream} from "@/services/base.service";
import type {CampaignInsights} from "@/types/service.types";

export function LiveMetrics({ campaignId }: { campaignId: string }) {
  const { data: initialData } =
    useSuspenseCampaignInsightsByIdQuery(campaignId);
  const [metrics, setMetrics] = useState<CampaignInsights | null>(
    initialData?.insights || null,
  );

  useEffect(() => {
    const stream = sseEventStream(`/campaigns/${campaignId}/insights/stream`, {
      onMessage: (e: MessageEvent) => {
        try {
          const data = JSON.parse(e.data);
          if (data.insights) {
            setMetrics(data.insights);
          }
        } catch (error) {
          console.error("Failed to parse SSE data", error);
        }
      },
    });

    return () => {
      stream.close();
    };
  }, [campaignId]);

  if (!metrics) return null;

  const stats = [
    {
      title: "Impressions",
      value: metrics.impressions.toLocaleString(),
      icon: ChartLineData02Icon,
      color: "text-blue-500",
    },
    {
      title: "Clicks",
      value: metrics.clicks.toLocaleString(),
      icon: MouseRightClick06Icon,
      color: "text-orange-500",
    },
    {
      title: "Conversions",
      value: metrics.conversions.toLocaleString(),
      icon: Exchange03Icon,
      color: "text-emerald-500",
    },
    {
      title: "Spend",
      value: `$${metrics.spend.toLocaleString()}`,
      icon: DollarSend02Icon,
      color: "text-rose-500",
    },
    {
      title: "CTR",
      value: `${metrics.ctr.toFixed(2)}%`,
      icon: CursorPointer01Icon,
      color: "text-violet-500",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
          </span>
          Live Metrics
        </h3>
        <p className="text-xs text-muted-foreground">
          Last updated: {new Date(metrics.timestamp).toLocaleTimeString()}
        </p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {stats.map((stat) => (
          <Card
            key={stat.title}
            className="overflow-hidden border-none shadow-sm bg-muted/30"
          >
            <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {stat.title}
              </CardTitle>
              {stat.icon && (
                <HugeiconsIcon icon={stat.icon} className={"size-5"} />
              )}
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

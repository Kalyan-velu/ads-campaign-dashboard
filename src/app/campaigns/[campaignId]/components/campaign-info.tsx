"use client";

import {Calendar01Icon, Dollar01FreeIcons, Wallet01Icon,} from "@hugeicons/core-free-icons";
import {HugeiconsIcon} from "@hugeicons/react";
import {Badge} from "@/components/ui/badge";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {useSuspenseCampaignByIdQuery} from "@/hooks/query/useCampaignByIdQuery";

const statusVariants: Record<
  string,
  "default" | "secondary" | "outline" | "destructive"
> = {
  active: "default",
  paused: "secondary",
  completed: "outline",
};

export function CampaignInfo({ campaignId }: { campaignId: string }) {
  const { data } = useSuspenseCampaignByIdQuery(campaignId);
  const campaign = data?.campaign;

  if (!campaign) return null;

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CardTitle className="text-2xl font-bold">{campaign.name}</CardTitle>
          <div className="flex items-center gap-2">
            <Badge
              variant={statusVariants[campaign.status] || "outline"}
              className="capitalize"
            >
              {campaign.status}
            </Badge>
            <span className="text-xs text-muted-foreground font-mono">
              ID: {campaign.id}
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <HugeiconsIcon
                icon={Wallet01Icon}
                className={"size-5 text-primary"}
              />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                Total Budget
              </p>
              <p className="text-lg font-bold">
                ${campaign.budget.toLocaleString()}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <HugeiconsIcon
                icon={Dollar01FreeIcons}
                className={"size-5 text-primary"}
              />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                Daily Budget
              </p>
              <p className="text-lg font-bold">
                ${campaign.daily_budget.toLocaleString()}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <HugeiconsIcon
                icon={Calendar01Icon}
                className={"size-5 text-primary"}
              />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                Created
              </p>
              <p className="text-lg font-bold">
                {new Date(campaign.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-2">
            Target Platforms
          </p>
          <div className="flex flex-wrap gap-2">
            {campaign.platforms.map((platform) => (
              <Badge
                key={platform}
                variant="secondary"
                className="capitalize px-3"
              >
                {platform}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

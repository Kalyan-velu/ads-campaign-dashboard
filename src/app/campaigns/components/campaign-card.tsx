import {Calendar01Icon, Dollar01FreeIcons, Wallet01Icon,} from "@hugeicons/core-free-icons";
import {HugeiconsIcon} from "@hugeicons/react";
import {TrendingUp} from "lucide-react";
import Link from "next/link";
import {Badge} from "@/components/ui/badge";
import {Card, CardContent, CardDescription, CardHeader, CardTitle,} from "@/components/ui/card";
import type {Campaign} from "@/types/service.types";

interface Props {
  campaign: Campaign;
}

const statusVariants: Record<
  string,
  "default" | "secondary" | "outline" | "destructive"
> = {
  active: "default",
  paused: "secondary",
  completed: "outline",
};

export default function CampaignCard({ campaign }: Props) {
  return (
    <Card
      className="flex flex-col h-full transition-all hover:shadow-md overflow-hidden group"
      data-slot="campaign-card"
    >
      <CardHeader className="p-4 pb-2 space-y-2">
        <div className="flex items-center justify-between">
          <Badge
            variant={statusVariants[campaign.status] || "outline"}
            className="capitalize font-semibold"
          >
            {campaign.status}
          </Badge>
          <div className="flex gap-1">
            {campaign.platforms.map((platform) => (
              <Badge
                key={platform}
                variant="outline"
                className="text-[10px] capitalize px-1.5 py-0 bg-muted/30"
              >
                {platform}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <CardTitle
            className="text-base font-bold line-clamp-1 leading-tight group-hover:text-primary transition-colors"
            title={campaign.name}
          >
            {campaign.name}
          </CardTitle>
          <CardDescription className="text-xs flex items-center gap-1.5 mt-1">
            <HugeiconsIcon icon={Calendar01Icon} className={"size-3.5 "} />
            <span>
              Created {new Date(campaign.created_at).toLocaleDateString()}
            </span>
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="p-4 pt-2 flex-1 flex flex-col justify-between space-y-4">
        <div className="grid grid-cols-2 gap-3 py-3 border-y border-border/50">
          <div className="space-y-0.5">
            <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-1">
              <HugeiconsIcon icon={Wallet01Icon} className={"size-3 "} />
              Total Budget
            </p>
            <p className="text-sm font-bold truncate">
              ${campaign.budget.toLocaleString()}
            </p>
          </div>
          <div className="space-y-0.5 border-l border-border/50 pl-3">
            <p className="  text-[10px] font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-1">
              <HugeiconsIcon
                icon={Dollar01FreeIcons}
                className={"size-3 text-muted-foreground"}
              />
              Daily Budget
            </p>
            <p className="text-sm font-bold truncate">
              ${campaign.daily_budget.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
          <Link
            href={`/campaigns/${campaign.id}`}
            className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <TrendingUp className="w-3.5 h-3.5 text-primary" />
            <span className="font-semibold text-primary">View Insights</span>
          </Link>
          <span className="text-[10px] font-medium text-muted-foreground/60 uppercase">
            ID: {campaign.id.slice(0, 8)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

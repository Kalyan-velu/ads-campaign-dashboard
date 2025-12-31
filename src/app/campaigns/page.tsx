import {dehydrate, HydrationBoundary} from "@tanstack/react-query";
import {Plus} from "lucide-react";
import {Suspense} from "react";
import CampaignStats from "@/app/campaigns/components/campaign-stats";
import CampaignsList from "@/app/campaigns/components/campaigns-list";
import {Button} from "@/components/ui/button";
import {Skeleton} from "@/components/ui/skeleton";
import {getQueryClient} from "@/lib/query-client";
import {getCampaigns, getGlobalInsights} from "@/services/campaign.service";

export default function CampaignsPage() {
  const queryClients = getQueryClient();

  void Promise.all([
    queryClients.prefetchQuery({
      queryKey: ["campaigns"],
      queryFn: getCampaigns,
    }),
    queryClients.prefetchQuery({
      queryKey: ["campaigns", "insights"],
      queryFn: getGlobalInsights,
    }),
  ]);
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Campaigns</h1>
          <p className="text-muted-foreground">
            Manage, monitor and optimize your advertising performance.
          </p>
        </div>
        <Button disabled className="w-fit">
          <Plus className="mr-2 h-4 w-4" />
          Create Campaign
        </Button>
      </div>

      <HydrationBoundary state={dehydrate(queryClients)}>
        <div className="space-y-8">
          <Suspense
            fallback={
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: Nothing to add here
                  <Skeleton key={i} className="h-32 w-full" />
                ))}
              </div>
            }
          >
            <CampaignStats />
          </Suspense>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight">
              All Campaigns
            </h2>
            <CampaignsList />
          </div>
        </div>
      </HydrationBoundary>
    </div>
  );
}

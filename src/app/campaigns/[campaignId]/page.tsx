import {ArrowLeft01Icon} from "@hugeicons/core-free-icons";
import {HugeiconsIcon} from "@hugeicons/react";
import {dehydrate, HydrationBoundary} from "@tanstack/react-query";
import Link from "next/link";
import {Suspense} from "react";
import {Skeleton} from "@/components/ui/skeleton";
import {getCampaignByIdQueryOptions} from "@/hooks/query/useCampaignByIdQuery";
import {getCampaignInsightsByIdQueryOptions} from "@/hooks/query/useCampaignInsightsQuery";
import {campaignsQueryOptions} from "@/hooks/query/useCampaignsQuery";
import {getQueryClient} from "@/lib/query-client";
import {CampaignInfo} from "./components/campaign-info";
import {LiveMetrics} from "./components/live-metrics";
import {RelatedCampaigns} from "./components/related-campaigns";

export default async function CampaignDetailsPage({
  params,
}: {
  params: Promise<{ campaignId: string }>;
}) {
  const queryClient = getQueryClient();
  const campaignId = (await params).campaignId;

  await Promise.all([
    queryClient.prefetchQuery(getCampaignByIdQueryOptions(campaignId)),
    queryClient.prefetchQuery(getCampaignInsightsByIdQueryOptions(campaignId)),
    queryClient.prefetchQuery(campaignsQueryOptions),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Link
            href="/campaigns"
            className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} className="size-6 mr-0.5" />
            Back to Campaigns
          </Link>
        </div>

        <div className="grid  grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Suspense fallback={<Skeleton className="h-64 w-full" />}>
              <CampaignInfo campaignId={campaignId} />
            </Suspense>

            <Suspense
              fallback={
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                  {[...Array(5)].map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: Loading skeleton
                    <Skeleton key={i} className="h-24 w-full" />
                  ))}
                </div>
              }
            >
              <LiveMetrics campaignId={campaignId} />
            </Suspense>
          </div>

          <aside className="space-y-6">
            <Suspense
              fallback={
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: Loading skeleton
                    <Skeleton key={i} className="h-40 w-full" />
                  ))}
                </div>
              }
            >
              <RelatedCampaigns campaignId={campaignId} />
            </Suspense>
          </aside>
        </div>
      </div>
    </HydrationBoundary>
  );
}

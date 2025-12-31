import {ArrowLeft01Icon} from "@hugeicons/core-free-icons";
import {HugeiconsIcon} from "@hugeicons/react";
import Link from "next/link";
import {Skeleton} from "@/components/ui/skeleton";

export default function CampaignDetailsLoading() {
  return (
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* CampaignInfo skeleton */}
          <Skeleton className="h-64 w-full" />

          {/* LiveMetrics skeleton */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[...Array(5)].map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: Loading skeleton
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        </div>

        <aside className="space-y-6">
          {/* RelatedCampaigns skeleton */}
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: Loading skeleton
              <Skeleton key={i} className="h-40 w-full" />
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

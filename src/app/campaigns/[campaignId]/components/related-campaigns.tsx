"use client";

import {memo, useMemo} from "react";
import CampaignCard from "@/app/campaigns/components/campaign-card";
import {useSuspenseCampaignByIdQuery} from "@/hooks/query/useCampaignByIdQuery";
import {useSuspenseCampaignsQuery} from "@/hooks/query/useCampaignsQuery";

export const RelatedCampaigns = memo(
  ({ campaignId }: { campaignId: string }) => {
    const { data: currentCampaignData } =
      useSuspenseCampaignByIdQuery(campaignId);
    const { data: allCampaignsData } = useSuspenseCampaignsQuery();

    const currentCampaign = currentCampaignData?.campaign;

    // biome-ignore lint/correctness/useExhaustiveDependencies: False Positive
    const relatedCampaigns = useMemo(
      () =>
        allCampaignsData?.campaigns.filter(
          (c) =>
            c.id !== campaignId &&
            c.platforms.some((p) => currentCampaign?.platforms.includes(p)),
        ),
      [allCampaignsData, campaignId],
    );

    if (!relatedCampaigns || relatedCampaigns.length === 0) {
      return (
        <div className="text-sm text-muted-foreground p-4 border rounded-lg border-dashed text-center">
          No other campaigns on these platforms.
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">
          Other Campaigns on same platforms
        </h3>
        <div className="flex flex-col gap-4">
          {relatedCampaigns.slice(0, 5).map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      </div>
    );
  },
);
RelatedCampaigns.displayName = "RelatedCampaigns";

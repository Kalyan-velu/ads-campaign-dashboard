import {fetcher} from "@/services/base.service";
import type {
  CampaignInsightsResponse,
  CampaignsResponse,
  GlobalInsightsResponse,
  SingleCampaignResponse,
} from "@/types/service.types";

export const getCampaigns = async () =>
  fetcher<CampaignsResponse>("/campaigns");

export const getCampaignById = (id: string) =>
  fetcher<SingleCampaignResponse>(`/campaigns/${id}`);

// Campaign Insights
/**
 * Get all campaign insights
 * @returns {Promise<GlobalInsightsResponse|null>}
 */
export const getGlobalInsights = async (): Promise<GlobalInsightsResponse | null> =>
  fetcher<GlobalInsightsResponse>("/campaigns/insights");

export const getCampaignInsightsById = async (
  id: string,
): Promise<CampaignInsightsResponse | null> =>
  fetcher<CampaignInsightsResponse>(`/campaigns/${id}/insights`);

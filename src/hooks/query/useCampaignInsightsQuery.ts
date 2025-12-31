import {useQuery, useSuspenseQuery} from "@tanstack/react-query";
import {getCampaignInsightsById} from "@/services/campaign.service";

export const getCampaignInsightsByIdQueryOptions = (id: string) => {
  return {
    queryKey: ["campaigns", id, "insights"],
    queryFn: () => getCampaignInsightsById(id),
    enabled: !!id,
  };
};

export const useCampaignInsightsByIdQuery = (id: string) => {
  const options = getCampaignInsightsByIdQueryOptions(id);
  return useQuery(options);
};

export const useSuspenseCampaignInsightsByIdQuery = (id: string) => {
  const options = getCampaignInsightsByIdQueryOptions(id);
  return useSuspenseQuery(options);
};

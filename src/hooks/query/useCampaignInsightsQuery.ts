import {useQuery} from "@tanstack/react-query";
import {getCampaignInsightsById} from "@/services/campaign.service";

export const useCampaignInsightsQuery = (id: string) => {
  return useQuery({
    queryKey: ["campaigns", id, "insights"],
    queryFn: () => getCampaignInsightsById(id),
    enabled: !!id,
  });
};

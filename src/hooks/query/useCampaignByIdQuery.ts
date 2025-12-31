import {useQuery, useSuspenseQuery} from "@tanstack/react-query";
import {getCampaignById} from "@/services/campaign.service";

export const getCampaignByIdQueryOptions = (id: string) => {
  return {
    queryKey: ["campaigns", id],
    queryFn: async () => getCampaignById(id),
    enabled: !!id,
  };
};

export const useCampaignByIdQuery = (id: string) => {
  const options = getCampaignByIdQueryOptions(id);
  return useQuery(options);
};

export const useSuspenseCampaignByIdQuery = (id: string) => {
  const options = getCampaignByIdQueryOptions(id);
  return useSuspenseQuery(options);
};

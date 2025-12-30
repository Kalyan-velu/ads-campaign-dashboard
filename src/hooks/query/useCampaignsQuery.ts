import {useQuery, useSuspenseQuery} from "@tanstack/react-query";
import {getCampaigns} from "@/services/campaign.service";

export const campaignsQueryOptions = {
  queryKey: ["campaigns"],
  queryFn: getCampaigns,
};

export const useCampaignsQuery = (options: { enabled?: boolean } = {}) => {
  return useQuery({ ...campaignsQueryOptions, ...options });
};

export const useSuspenseCampaignsQuery = (
  options: { enabled?: boolean } = {},
) => {
  return useSuspenseQuery({ ...campaignsQueryOptions, ...options });
};

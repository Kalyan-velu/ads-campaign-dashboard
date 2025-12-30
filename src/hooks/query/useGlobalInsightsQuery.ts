import {useQuery, useSuspenseQuery} from "@tanstack/react-query";
import {getGlobalInsights} from "@/services/campaign.service";

export const globalInsightsQueryOptions = {
  queryKey: ["campaigns", "insights"],
  queryFn: getGlobalInsights,
};

export const useGlobalInsightsQuery = () => {
  return useQuery(globalInsightsQueryOptions);
};

export const useSuspenseGlobalInsightsQuery = () => {
  return useSuspenseQuery(globalInsightsQueryOptions);
};

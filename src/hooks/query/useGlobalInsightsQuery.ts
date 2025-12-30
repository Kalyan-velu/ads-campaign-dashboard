import {useQuery} from "@tanstack/react-query";
import {getGlobalInsights} from "@/services/campaign.service";

export const useGlobalInsightsQuery = () => {
  return useQuery({
    queryKey: ["campaigns", "insights"],
    queryFn: getGlobalInsights,
  });
};

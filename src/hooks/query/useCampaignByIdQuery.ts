import {useQuery} from "@tanstack/react-query";
import {getCampaignById} from "@/services/campaign.service";

export const useCampaignByIdQuery = (id: string) => {
  return useQuery({
    queryKey: ["campaigns", id],
    queryFn: async () => getCampaignById(id),
  });
};

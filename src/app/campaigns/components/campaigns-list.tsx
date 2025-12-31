"use client";

import {Search, XCircle} from "lucide-react";
import type React from "react";
import {memo, useMemo, useState} from "react";
import CampaignCard from "@/app/campaigns/components/campaign-card";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Tabs, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {useSuspenseCampaignsQuery} from "@/hooks/query/useCampaignsQuery";
import {debounce} from "@/lib/utils";
import type {Campaign} from "@/types/service.types";

const CampaignsList = () => {
  const { data } = useSuspenseCampaignsQuery();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const debounceSearch = useMemo(
    () =>
      debounce((value: string) => {
        setSearch(value);
      }, 150),
    [],
  );

  const clearFilters = () => {
    setSearch("");
    setStatus("all");
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    debounceSearch(e.target.value);
  };

  const filteredCampaigns = useMemo(() => {
    if (!data?.campaigns) return [];

    return data.campaigns.filter((campaign) => {
      const matchesSearch = campaign.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesStatus = status === "all" || campaign.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [data?.campaigns, search, status]);

  return (
    <div className="space-y-6" data-slot="campaigns-list">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-2.5 top-2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search campaigns..."
            className="pl-9"
            value={search}
            onChange={handleSearch}
          />
        </div>
        <CampaignsFilterTabs status={status} setStatus={setStatus} />
      </div>
      {filteredCampaigns.length > 0 ? (
        <CampaignsFilteredList filteredCampaigns={filteredCampaigns} />
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center border rounded-lg bg-muted/10">
          <XCircle className="h-10 w-10 text-muted-foreground/50 mb-4" />
          <p className="text-lg font-medium">No campaigns found</p>
          <p className="text-sm text-muted-foreground mb-4">
            Try adjusting your search or filters to find what you're looking
            for.
          </p>
          <Button variant="outline" onClick={clearFilters}>
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  );
};

const CampaignsFilterTabs = memo<{
  status: string;
  setStatus: (value: string) => void;
}>(({ status, setStatus }) => {
  return (
    <Tabs value={status} onValueChange={setStatus} className="w-fit">
      <TabsList>
        <TabsTrigger value="all">All</TabsTrigger>
        <TabsTrigger value="active">Active</TabsTrigger>
        <TabsTrigger value="paused">Paused</TabsTrigger>
        <TabsTrigger value="completed">Completed</TabsTrigger>
      </TabsList>
    </Tabs>
  );
});
CampaignsFilterTabs.displayName = "CampaignsFilterTabs";
const CampaignsFilteredList = memo<{ filteredCampaigns: Campaign[] }>(
  ({ filteredCampaigns }) => {
    return (
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredCampaigns.map((campaign) => (
          <CampaignCard campaign={campaign} key={campaign.id} />
        ))}
      </div>
    );
  },
);
CampaignsFilteredList.displayName = "CampaignsFilteredList";

export default CampaignsList;

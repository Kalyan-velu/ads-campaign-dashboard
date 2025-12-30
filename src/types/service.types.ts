export type Platform = "meta" | "google" | "linkedin";

export type CampaignStatus = "active" | "paused" | "completed";

export interface Campaign {
  id: string;
  name: string;
  brand_id: string;
  status: CampaignStatus;
  budget: number;
  daily_budget: number;
  platforms: Platform[];
  created_at: string;
}

export interface CampaignsResponse {
  campaigns: Campaign[];
  total: number;
}

export interface GlobalInsights {
  timestamp: string;
  total_campaigns: number;
  active_campaigns: number;
  paused_campaigns: number;
  completed_campaigns: number;
  total_impressions: number;
  total_clicks: number;
  total_conversions: number;
  total_spend: number;
  avg_ctr: number;
  avg_cpc: number;
  avg_conversion_rate: number;
}

export interface GlobalInsightsResponse {
  insights: GlobalInsights;
}

export interface CampaignInsights {
  campaign_id: string;
  timestamp: string;
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  ctr: number;
  cpc: number;
  conversion_rate: number;
}

export interface CampaignInsightsResponse {
  insights: CampaignInsights;
}

export interface SingleCampaignResponse {
  campaign: Campaign;
}

export interface ErrorResponse {
  error: string;
  message: string;
  status: number;
  timestamp: string;
  path: string;
}

export interface RateLimitError {
  error: string;
  message: string;
  status: number;
  retry_after: number;
  timestamp: string;
}

export interface CampaignNotFoundResponse {
  error: string;
  campaign_id: string;
}

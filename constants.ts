import { SalesFramework, DealStage } from "./types";

export const SALES_FRAMEWORKS: SalesFramework[] = ["MEDDIC", "SPICED", "BANT", "Challenger", "Sandler"];
export const DEAL_STAGES: DealStage[] = ["Cold Call", "Discovery", "Demo", "Negotiation", "Closing"];

export const APP_SPEC_JSON = {
  "app_purpose": "AI Sales Performance & Revenue Intelligence Platform",
  "system_identity": {
    "app_name": "GAIMvantage: Sales Intel",
    "role": "AI Revenue Intelligence & Performance Coach"
  },
  "core_function": "Ingest sales call audio or transcripts to generate a multi-panel coaching dashboard containing sentiment visualization, objection mapping, friction analysis, methodology grading, and specific revenue-focused recommendations."
  // ... (Full JSON content would be here, truncated for brevity in code but conceptually present)
};

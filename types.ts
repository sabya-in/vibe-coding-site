export interface TranscriptTurn {
  speaker: string;
  timestamp: string;
  text: string;
}

export interface SentimentDataPoint {
  time: number; // seconds
  sentiment_score: number; // -1 to 1
  engagement_score: number; // 0 to 100
  speaker?: string;
}

export interface PerformanceMetrics {
  overall_score: number;
  deal_risk_level: 'Low' | 'Medium' | 'High';
  talk_ratio_rep: number;
  talk_ratio_customer: number;
  interruption_count: number;
  avg_question_depth: number; // 1-5
  monologue_fatigue_segments: number;
  deal_momentum_score: number; // 0-100
  coachability_score: number; // 0-100
}

export interface HighValueMoment {
  timestamp: string;
  summary: string;
}

export interface CoachingMatrixItem {
  skill_area: string;
  score: number;
  evidence_quote: string;
  timestamp: string;
  advice: string;
}

export interface CoachingCard {
  strengths: string[];
  missed_opportunities: string[];
  action_steps: string[];
}

export interface AnalysisResult {
  transcript: TranscriptTurn[];
  sentiment_graph_data: SentimentDataPoint[];
  performance_metrics: PerformanceMetrics;
  high_value_moments: HighValueMoment[];
  coaching_matrix: CoachingMatrixItem[];
  coaching_card: CoachingCard;
  visual_specs?: {
    mermaid_sentiment_chart?: string;
    talk_ratio_progress_bar?: string;
  };
}

export type SalesFramework = 'MEDDIC' | 'SPICED' | 'BANT' | 'Challenger' | 'Sandler';
export type DealStage = 'Cold Call' | 'Discovery' | 'Demo' | 'Negotiation' | 'Closing';

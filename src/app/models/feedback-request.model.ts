export interface FeedbackRequest {
  contentId: string;
  duration: number;
  category: number; // ContentCategory enum
  feedback: number;
}

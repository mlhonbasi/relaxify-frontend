import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';

export interface AgentChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface AgentChatRequest {
  message: string;
  history: AgentChatTurn[];
  page?: string;
  pageContext?: string;
}

export interface AgentToolCall {
  name: string;
  args: Record<string, unknown>;
  error: boolean;
}

export interface AgentChatResponse {
  reply: string;
  toolCalls: AgentToolCall[];
  usage: { inputTokens: number; outputTokens: number; llmCalls: number };
  latencyMs: number;
  model: string;
}

@Injectable({ providedIn: 'root' })
export class AgentChatService {
  constructor(private http: HttpClient) {}

  chat(request: AgentChatRequest): Observable<AgentChatResponse> {
    return this.http.post<AgentChatResponse>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AGENT.CHAT}`, request);
  }
}

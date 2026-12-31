import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Story {
  _id: string;
  legacyId: number;
  title: string;
  slug: string;
  summary: string;
  content: string;
  author: string;
  status: string;
  created_at: string;
}

interface StoryListResponse {
  success: boolean;
  count: number;
  stories: Story[];
}

interface StoryDetailResponse {
  success: boolean;
  story: Story;
}

@Injectable({
  providedIn: 'root'
})
export class StoryService {

  private readonly apiUrl = 'http://localhost:5000/api/stories';

  constructor(private http: HttpClient) {}

  getStories(): Observable<StoryListResponse> {
    return this.http.get<StoryListResponse>(this.apiUrl);
  }

  getStoryBySlug(slug: string): Observable<StoryDetailResponse> {
    return this.http.get<StoryDetailResponse>(
      `${this.apiUrl}/${encodeURIComponent(slug)}`
    );
  }
}
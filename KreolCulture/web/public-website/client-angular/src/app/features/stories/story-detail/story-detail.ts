import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import {
  Story,
  StoryService
} from '../../../core/services/story';

@Component({
  selector: 'app-story-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './story-detail.html',
  styleUrl: './story-detail.css'
})
export class StoryDetail implements OnInit {

  story: Story | null = null;
  loading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private storyService: StoryService
  ) {}

  ngOnInit(): void {

    const slug = this.route.snapshot.paramMap.get('slug');

    if (!slug) {
      this.errorMessage = 'Story not found.';
      this.loading = false;
      return;
    }

    this.storyService.getStoryBySlug(slug).subscribe({

      next: (response) => {
        this.story = response.story;
        this.loading = false;
      },

      error: (error) => {
        console.error('Story Detail API Error:', error);

        this.errorMessage =
          error.error?.message || 'Unable to load this story.';

        this.loading = false;
      }

    });
  }
}
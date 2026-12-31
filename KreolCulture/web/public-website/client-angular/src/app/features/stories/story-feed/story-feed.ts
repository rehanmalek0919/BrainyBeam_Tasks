import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import {
  Story,
  StoryService
} from '../../../core/services/story';

@Component({
  selector: 'app-story-feed',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './story-feed.html',
  styleUrl: './story-feed.css'
})
export class StoryFeed implements OnInit {

  stories: Story[] = [];
  loading = true;
  errorMessage = '';

  constructor(private storyService: StoryService) {}

  ngOnInit(): void {
    this.storyService.getStories().subscribe({

      next: (response) => {
        this.stories = response.stories ?? [];
        this.loading = false;
      },

      error: (error) => {
        console.error('Story API Error:', error);

        this.errorMessage =
          error.error?.message ||
          'Unable to load stories. Please try again later.';

        this.loading = false;
      }

    });
  }
}
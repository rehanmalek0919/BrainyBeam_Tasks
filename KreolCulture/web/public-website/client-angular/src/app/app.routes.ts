import { Routes } from '@angular/router';

import { Home } from './features/home/home';
import { StoryFeed } from './features/stories/story-feed/story-feed';
import { StoryDetail } from './features/stories/story-detail/story-detail';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Dashboard } from './features/dashboard/dashboard';

export const routes: Routes = [

  { path: '', component: Home },

  { path: 'stories', component: StoryFeed },

  { path: 'stories/:slug', component: StoryDetail },

  { path: 'login', component: Login },

  { path: 'register', component: Register },

  { path: 'dashboard', component: Dashboard },

  { path: '**', redirectTo: '' }

];
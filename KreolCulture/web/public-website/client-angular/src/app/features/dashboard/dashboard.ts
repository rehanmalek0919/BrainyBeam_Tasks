import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { StoryService } from '../../core/services/story';
interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}
interface AuthResponse {
  success: boolean;
  message: string;
  user: User;
}
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  user: User = {
    id: '',
    name: 'Community Member',
    email: '',
    role: 'User'
  };
  totalStories = 0;
  loading = true;
  errorMessage = '';
  private readonly authUrl = 'http://localhost:5000/api/auth/me';
  constructor(
    private http: HttpClient,
    private router: Router,
    private storyService: StoryService
  ) {}
  ngOnInit(): void {
  const savedUser = localStorage.getItem('user');
  if (savedUser) {
    try {
      const userData = JSON.parse(savedUser);
      this.user = {
        id: userData.id || '',
        name: userData.name || userData.fullName || 'Community Member',
        email: userData.email || '',
        role: userData.role || 'User'
      };
    } catch (error) {
      console.error('User Data Error:', error);
    }
  }
  this.verifyUser();
  }
  verifyUser(): void {
    const token = localStorage.getItem('token');
    if (!token) {
      this.logout();
      return;
    }
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    this.http.get<AuthResponse>(this.authUrl, { headers }).subscribe({
      next: (response) => {
        if (!response.success || !response.user) {
          this.logout();
          return;
        }
        this.user = {
          id: response.user.id || '',
          name: response.user.name || 'Community Member',
          email: response.user.email || '',
          role: response.user.role || 'User'
        };
       localStorage.setItem('user', JSON.stringify(this.user));
       this.loadStories();
      },
      error: (error) => {
        console.error('Authentication Verification Error:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        this.router.navigate(['/login']);
      }
    });
  }
  loadStories(): void {
    this.storyService.getStories().subscribe({
      next: (response) => {
        this.totalStories = response.count ?? 0;
        this.loading = false;
      },
      error: (error) => {
        console.error('Dashboard Stories Error:', error);
        this.loading = false;
      }
    });
  }
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
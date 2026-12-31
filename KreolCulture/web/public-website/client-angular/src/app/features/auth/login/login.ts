import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';

interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';
  loading = false;
  errorMessage = '';
  successMessage = '';

  private readonly apiUrl = 'http://localhost:5000/api/auth/login';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login(): void {

    this.errorMessage = '';
    this.successMessage = '';

    if (!this.email.trim() || !this.password) {
      this.errorMessage = 'Please enter email and password.';
      return;
    }

    this.loading = true;

    this.http.post<LoginResponse>(this.apiUrl, {
      email: this.email.trim(),
      password: this.password
    }).subscribe({

      next: (response) => {

        if (response.success && response.token) {

          localStorage.setItem('token', response.token);
          localStorage.setItem('user', JSON.stringify(response.user));

          this.successMessage = 'Login successful!';

          this.router.navigate(['/dashboard']);

        } else {
          this.errorMessage = response.message || 'Login failed.';
        }

        this.loading = false;
      },

      error: (error) => {

        this.errorMessage =
          error.error?.message ||
          'Unable to connect to the server. Please try again.';

        this.loading = false;
      }

    });
  }
}

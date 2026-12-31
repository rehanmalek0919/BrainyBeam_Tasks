import { Component, OnInit } from '@angular/core';
import {
  Router,
  RouterOutlet,
  NavigationEnd
} from '@angular/router';

import { filter } from 'rxjs';

import { Header } from './shared/components/header/header';
import { Footer } from './shared/components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  isDashboard = false;

  constructor(private router: Router) {}

  ngOnInit(): void {

    this.updateLayout(this.router.url);

    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe((event) => {
        this.updateLayout(event.urlAfterRedirects);
      });
  }

  updateLayout(url: string): void {
    this.isDashboard = url.startsWith('/dashboard');
  }
}
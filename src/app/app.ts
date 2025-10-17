import { NgIf } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

import { NavTabsComponent, NavTab } from './shared/components/nav-tabs/nav-tabs.component';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavTabsComponent, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly authService = inject(AuthService);

  protected readonly user = toSignal(this.authService.user$, { initialValue: null });
  protected readonly authLoading = this.authService.loading;
  protected readonly authError = signal<string | null>(null);

  protected readonly tabs: NavTab[] = [
    { label: 'Home', route: '' },
    { label: 'Tasks', route: 'tasks' },
    { label: 'Finance', route: 'finance' },
    { label: 'Fitness', route: 'fitness' },
    { label: 'Journal', route: 'journal' },
    { label: 'Settings', route: 'settings' }
  ];

  async signInWithGoogle(): Promise<void> {
    this.authError.set(null);
    try {
      await this.authService.signInWithGoogle();
    } catch (error) {
      this.authError.set(this.humanizeError(error));
    }
  }

  async signOut(): Promise<void> {
    this.authError.set(null);
    try {
      await this.authService.signOut();
    } catch (error) {
      this.authError.set(this.humanizeError(error));
    }
  }

  private humanizeError(error: unknown): string {
    if (error instanceof Error && error.message) {
      return error.message;
    }

    return 'Something went wrong. Please try again.';
  }
}

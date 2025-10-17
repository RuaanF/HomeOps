import { CommonModule } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  protected readonly user = toSignal(this.authService.user$, { initialValue: null });
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly loading = this.authService.loading;

  constructor() {
    effect(() => {
      if (this.user()) {
        const returnUrl = this.activatedRoute.snapshot.queryParamMap.get('returnUrl');
        this.router.navigateByUrl(returnUrl || '/');
      }
    });
  }

  async signInWithGoogle(): Promise<void> {
    this.errorMessage.set(null);
    try {
      await this.authService.signInWithGoogle();
    } catch (error) {
      this.errorMessage.set(this.humanizeError(error));
    }
  }

  private humanizeError(error: unknown): string {
    if (error instanceof Error && error.message) {
      return error.message;
    }

    return 'We could not complete the sign-in. Please try again.';
  }
}

import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { SettingsState, ThemePreference } from '../models/settings.model';

@Injectable({ providedIn: 'root' })
export class SettingsService {
  private readonly storageKey = 'homeops_settings';
  private readonly renderer: Renderer2;
  private readonly stateSubject = new BehaviorSubject<SettingsState>(this.loadInitial());
  readonly state$ = this.stateSubject.asObservable();

  constructor(rendererFactory: RendererFactory2) {
    this.renderer = rendererFactory.createRenderer(null, null);
    this.applyTheme(this.state.theme);
  }

  get state(): SettingsState {
    return this.stateSubject.value;
  }

  toggleTheme(): void {
    const nextTheme: ThemePreference = this.state.theme === 'light' ? 'dark' : 'light';
    this.updateState({ theme: nextTheme });
  }

  reset(): void {
    this.updateState({ theme: 'light' });
  }

  private updateState(state: SettingsState): void {
    this.stateSubject.next(state);
    this.applyTheme(state.theme);

    if (this.isBrowser()) {
      localStorage.setItem(this.storageKey, JSON.stringify(state));
    }
  }

  private applyTheme(theme: ThemePreference): void {
    if (!this.isBrowser()) {
      return;
    }

    const body = document.body;
    if (theme === 'dark') {
      this.renderer.addClass(body, 'dark-theme');
      this.renderer.removeClass(body, 'light-theme');
    } else {
      this.renderer.addClass(body, 'light-theme');
      this.renderer.removeClass(body, 'dark-theme');
    }
  }

  private loadInitial(): SettingsState {
    if (this.isBrowser()) {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        try {
          return JSON.parse(stored) as SettingsState;
        } catch {
          /* ignore */
        }
      }
    }

    return { theme: 'light' };
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined';
  }
}

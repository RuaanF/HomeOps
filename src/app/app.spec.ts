import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { signal } from '@angular/core';

import { App } from './app';
import { AuthService } from './core/services/auth.service';

describe('App', () => {
  let authServiceStub: AuthService;

  beforeEach(async () => {
    authServiceStub = {
      user$: of(null),
      loading: signal(false),
      signInWithGoogle: jasmine.createSpy('signInWithGoogle'),
      signOut: jasmine.createSpy('signOut')
    } as unknown as AuthService;

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), { provide: AuthService, useValue: authServiceStub }]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('HomeOps');
  });
});

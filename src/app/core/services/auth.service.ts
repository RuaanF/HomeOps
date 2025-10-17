import { Injectable, signal } from '@angular/core';
import {
  Auth,
  GoogleAuthProvider,
  User,
  signInWithPopup,
  signOut as firebaseSignOut,
  user
} from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private readonly auth: Auth) {}

  readonly user$: Observable<User | null> = user(this.auth);

  readonly loading = signal(false);

  async signInWithGoogle(): Promise<User | null> {
    try {
      this.loading.set(true);
      const result = await signInWithPopup(this.auth, new GoogleAuthProvider());
      return result.user;
    } finally {
      this.loading.set(false);
    }
  }

  async signOut(): Promise<void> {
    this.loading.set(true);
    try {
      await firebaseSignOut(this.auth);
    } finally {
      this.loading.set(false);
    }
  }
}

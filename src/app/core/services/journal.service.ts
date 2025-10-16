import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { JournalEntry } from '../models/journal-entry.model';

@Injectable({ providedIn: 'root' })
export class JournalService {
  private readonly storageKey = 'homeops_journal';
  private readonly entriesSubject = new BehaviorSubject<JournalEntry[]>(this.loadInitial());
  readonly entries$ = this.entriesSubject.asObservable();

  get entries(): JournalEntry[] {
    return this.entriesSubject.value;
  }

  upsertEntry(entry: Omit<JournalEntry, 'id'> & { id?: number }): void {
    if (entry.id) {
      this.updateEntry(entry.id, entry);
      return;
    }

    const newEntry: JournalEntry = {
      id: this.generateId(),
      date: entry.date,
      content: entry.content
    };

    this.updateEntries([newEntry, ...this.entries]);
  }

  deleteEntry(id: number): void {
    this.updateEntries(this.entries.filter(entry => entry.id !== id));
  }

  reset(): void {
    this.updateEntries(this.defaultEntries());
  }

  private updateEntry(id: number, entry: Omit<JournalEntry, 'id'>): void {
    this.updateEntries(
      this.entries.map(item => (item.id === id ? { ...item, ...entry } : item))
    );
  }

  private updateEntries(entries: JournalEntry[]): void {
    this.entriesSubject.next(entries);
    if (this.isBrowser()) {
      localStorage.setItem(this.storageKey, JSON.stringify(entries));
    }
  }

  private loadInitial(): JournalEntry[] {
    if (this.isBrowser()) {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        try {
          return JSON.parse(stored) as JournalEntry[];
        } catch {
          /* ignore */
        }
      }
    }

    return this.defaultEntries();
  }

  private generateId(): number {
    return this.entries.reduce((max, entry) => Math.max(max, entry.id), 0) + 1;
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined';
  }

  private defaultEntries(): JournalEntry[] {
    const today = new Date().toISOString().slice(0, 10);

    return [
      {
        id: 1,
        date: today,
        content: 'Started sketching out HomeOps dashboard vision and priorities.'
      }
    ];
  }
}

import { AsyncPipe, DatePipe, NgFor, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { JournalService } from '../../core/services/journal.service';
import { JournalEntry } from '../../core/models/journal-entry.model';

@Component({
  selector: 'app-journal',
  standalone: true,
  imports: [ReactiveFormsModule, AsyncPipe, NgFor, NgIf, DatePipe],
  templateUrl: './journal.component.html',
  styleUrl: './journal.component.css'
})
export class JournalComponent {
  private readonly fb = inject(FormBuilder);
  private readonly journalService = inject(JournalService);

  readonly entries$ = this.journalService.entries$;
  readonly entryForm = this.fb.nonNullable.group({
    date: [new Date().toISOString().slice(0, 10), Validators.required],
    content: ['', Validators.required]
  });

  submit(): void {
    if (this.entryForm.invalid) {
      this.entryForm.markAllAsTouched();
      return;
    }

    this.journalService.upsertEntry(this.entryForm.getRawValue());
    this.entryForm.reset({
      date: new Date().toISOString().slice(0, 10),
      content: ''
    });
  }

  remove(entry: JournalEntry): void {
    this.journalService.deleteEntry(entry.id);
  }
}

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { NavTabsComponent, NavTab } from './shared/components/nav-tabs/nav-tabs.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavTabsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly tabs: NavTab[] = [
    { label: 'Home', route: '' },
    { label: 'Tasks', route: 'tasks' },
    { label: 'Finance', route: 'finance' },
    { label: 'Fitness', route: 'fitness' },
    { label: 'Journal', route: 'journal' },
    { label: 'Settings', route: 'settings' }
  ];
}

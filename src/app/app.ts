import { Component, signal } from '@angular/core';
import { Home } from './home/home';
import { Header } from './components/header/header';
import { NotesComponent } from './components/notes/notes';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Home, Header, NotesComponent],
  template: `
    <app-header></app-header>
    <main>
      <app-home></app-home>
      <app-notes></app-notes>
    </main>
  `,
})
export class App {
  protected readonly title = signal('astrapay-frontend');
}

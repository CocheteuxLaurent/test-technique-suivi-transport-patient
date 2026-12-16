import { Component, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
  protected readonly message = signal('...');

  constructor() {
    inject(HttpClient)
      .get('/api', { responseType: 'text' })
      .subscribe(
        (text) => this.message.set(text),
      )
  }
}

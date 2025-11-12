import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './hero.html',
  styleUrls: ['./hero.scss'],
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(8px)' }),
        animate('520ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class Hero {
  email = '';
  loading = false;
  subscribed = false;

  subscribe() {
    if (!this.validEmail(this.email)) { alert('Enter a valid email'); return; }
    this.loading = true;
    setTimeout(() => {
      this.loading = false;
      this.subscribed = true;
      this.email = '';
      alert('Thanks — subscription successful!');
    }, 800);
  }

  validEmail(e: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  }
}

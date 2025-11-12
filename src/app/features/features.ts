import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, query, stagger, animate } from '@angular/animations';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.html',
  styleUrls: ['./features.scss'],
  animations: [
    trigger('staggerCards', [
      transition(':enter', [
        query('.feature', [
          style({ opacity: 0, transform: 'translateY(8px)' }),
          stagger(100, [animate('420ms cubic-bezier(.2,.8,.2,1)', style({ opacity: 1, transform: 'translateY(0)' }))])
        ], { optional: true })
      ])
    ])
  ]
})
export class Features {
  items = [
    { icon: '🤖', title: 'Intelligent Workflows', text: 'Automate repeatable tasks and scale decision making.' },
    { icon: '📊', title: 'Advanced Analytics', text: 'Understand trends with real-time dashboards.' },
    { icon: '🔌', title: 'Seamless Integration', text: 'Plug into your CRM, cloud, and telephony.' }
  ];
}

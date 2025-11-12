import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrls: ['./services.scss']
})
export class Services {
  list = [
    { title: 'AI Model Development', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80&auto=format&fit=crop' },
    { title: 'Data Pipelines', img: 'https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?w=900&q=80&auto=format&fit=crop' },
    { title: 'Cloud Integration', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80&auto=format&fit=crop' },
  ];
}

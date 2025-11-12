import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class Header {
  @Output() navigate = new EventEmitter<string>();
  menuOpen = false;
  onNav(id: string) {
    this.navigate.emit(id);
    this.menuOpen = false;
  }
}

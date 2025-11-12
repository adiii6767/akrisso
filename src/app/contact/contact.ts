import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss']
})
export class Contact {
  name = '';
  company = '';
  email = '';
  phone = '';
  message = '';
  loading = false;
  success: string | null = null;
  error: string | null = null;

  private validateEmail(e: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  }

  submit() {
    this.error = null;
    this.success = null;
    if (!this.name.trim()) { this.error = 'Please enter your name.'; return; }
    if (!this.validateEmail(this.email)) { this.error = 'Please enter a valid email.'; return; }

    this.loading = true;
    setTimeout(() => {
      this.loading = false;
      this.success = 'Thanks — we received your message.';
      this.name = this.company = this.email = this.phone = this.message = '';
    }, 900);
  }
}

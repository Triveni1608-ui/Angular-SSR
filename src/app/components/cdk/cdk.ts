import { Component } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { CommonModule } from '@angular/common';

interface User {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-cdk',
  standalone: true,
  imports: [ScrollingModule, CommonModule],
  templateUrl: './cdk.html',
  styleUrl: './cdk.scss',
})
export class Cdk {
  readonly itemSize = 10
  readonly totalItems = 10_000;

  readonly users: User[] = Array.from({ length: this.totalItems }, (_, index) => {
    const id = index + 1;
    return {
      id,
      name: `User ${id}`,
      email: `user${id}@example.com`,
    };
  });

  trackByUserId(_index: number, user: User): number {
    return user.id;
  }
}

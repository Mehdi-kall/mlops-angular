import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PredictionService } from '../../services/prediction';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.html',
  styleUrl: './history.css'
})
export class History implements OnInit {
  history: any[] = [];
  loading = true;

  constructor(
    private pred: PredictionService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    const user = this.auth.getUser();
    this.pred.getHistory(user.user_id).subscribe({
      next: (res) => { this.history = res.history; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  back() { this.router.navigate(['/dashboard']); }

  modelIcon(type: string): string {
    const icons: any = {
      classification: '🎯', regression: '📈',
      clustering: '🗂️', timeseries: '📅'
    };
    return icons[type] || '🤖';
  }
}

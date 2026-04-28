import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { PredictionService } from '../../services/prediction';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  user: any = null;

  etlStatus = '';
  etlLoading = false;

  models = [
    { title: 'Classification',  subtitle: 'Fidélité Client',     icon: '🎯', route: '/classification', color: '#4f46e5' },
    { title: 'Régression',      subtitle: 'Montant Commande',    icon: '📈', route: '/regression',     color: '#059669' },
    { title: 'Clustering',      subtitle: 'Segmentation Client', icon: '🗂️', route: '/clustering',     color: '#d97706' },
    { title: 'Série Temporelle',subtitle: 'CA Mensuel',          icon: '📅', route: '/timeseries',     color: '#dc2626' },
    { title: 'Historique',      subtitle: 'Mes prédictions',     icon: '📋', route: '/history',        color: '#7c3aed' },
  ];

  constructor(
    private auth: AuthService,
    private router: Router,
    private pred: PredictionService
  ) {}

  ngOnInit() { this.user = this.auth.getUser(); }

  triggerETL() {
    this.etlLoading = true;
    this.etlStatus = '';
    this.pred.triggerETL().subscribe({
      next: (res) => {
        this.etlStatus = `✅ DAG déclenché — Run ID: ${res.dag_run_id}`;
        this.etlLoading = false;
      },
      error: (e) => {
        this.etlStatus = `❌ Erreur: ${e.error?.detail || 'Airflow inaccessible'}`;
        this.etlLoading = false;
      }
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}

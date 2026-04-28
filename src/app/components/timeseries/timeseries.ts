import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PredictionService } from '../../services/prediction';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-timeseries',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './timeseries.html',
  styleUrl: './timeseries.css'
})
export class Timeseries {
  loading = false;
  result: any = null;
  error = '';

  // Historique mensuel minimum 4 mois
  history = [
    { Date: '2024-09-01', CA_Mensuel: 12000, Quantite_Mensuelle: 80, Nb_Commandes: 25, Remise_Totale: 500, Prix_Moyen_Unite: 150 },
    { Date: '2024-10-01', CA_Mensuel: 14500, Quantite_Mensuelle: 95, Nb_Commandes: 30, Remise_Totale: 600, Prix_Moyen_Unite: 152 },
    { Date: '2024-11-01', CA_Mensuel: 13200, Quantite_Mensuelle: 88, Nb_Commandes: 28, Remise_Totale: 550, Prix_Moyen_Unite: 150 },
    { Date: '2024-12-01', CA_Mensuel: 18000, Quantite_Mensuelle: 120, Nb_Commandes: 40, Remise_Totale: 900, Prix_Moyen_Unite: 150 },
    { Date: '2025-01-01', CA_Mensuel: 11000, Quantite_Mensuelle: 72, Nb_Commandes: 22, Remise_Totale: 400, Prix_Moyen_Unite: 152 },
  ];

  constructor(
    private pred: PredictionService,
    private auth: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  predict() {
    this.loading = true;
    this.error = '';
    this.result = null;
    this.cdr.detectChanges();

    this.pred.timeseries(this.history).subscribe({
      next: (res) => {
        this.result = res;
        this.loading = false;
        this.cdr.detectChanges();
        const user = this.auth.getUser();
        this.pred.saveResult({
          user_id: user.user_id,
          model_type: 'timeseries',
          input_data: { months: this.history.length },
          prediction: res.predictions[0],
          duration_ms: res.duration_ms
        }).subscribe();
      },
      error: (e) => {
        this.error = e.error?.detail || e.message || 'Erreur API';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  back() { this.router.navigate(['/dashboard']); }
}

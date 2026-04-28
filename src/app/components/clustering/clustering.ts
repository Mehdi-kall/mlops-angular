import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PredictionService } from '../../services/prediction';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-clustering',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './clustering.html',
  styleUrl: './clustering.css'
})
export class Clustering {
  loading = false;
  result: any = null;
  error = '';

  form = {
    Recency: 30,
    Frequency: 5,
    Monetary: 1500.0,
    Avg_Basket: 300.0,
    Total_Quantite: 15,
    Nb_Produits: 8,
    Total_Remise: 50.0,
    Total_Remboursement: 0.0,
    Nb_Ventes: 5,
    Mode_Vente_Principal: 1,
    Taux_Remise: 0.03,
    Is_Entreprise: 0
  };

  segmentColors: any = {
    'B2C Dormants':        '#6b7280',
    'B2B Actifs Moyens':   '#3b82f6',
    'B2C Remisés (à risque)': '#f59e0b',
    'B2B Grands Comptes':  '#8b5cf6',
    'B2C Récents Actifs':  '#10b981',
    'Inconnu':             '#374151'
  };

  constructor(
    private pred: PredictionService,
    private auth: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  getSegmentColor(): string {
    if (!this.result) return '#374151';
    const label = this.result.predictions[0].Segment_Label;
    return this.segmentColors[label] || '#374151';
  }

  predict() {
    this.loading = true;
    this.error = '';
    this.result = null;
    this.cdr.detectChanges();

    this.pred.cluster([this.form]).subscribe({
      next: (res) => {
        this.result = res;
        this.loading = false;
        this.cdr.detectChanges();
        const user = this.auth.getUser();
        this.pred.saveResult({
          user_id: user.user_id,
          model_type: 'clustering',
          input_data: this.form,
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

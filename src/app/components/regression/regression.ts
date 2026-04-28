import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PredictionService } from '../../services/prediction';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-regression',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './regression.html',
  styleUrl: './regression.css'
})
export class Regression {
  loading = false;
  result: any = null;
  error = '';

  form = {
    Numero_Commande: 'CMD-001',
    Quantite_totale: 3,
    Prix_Unite_moyen: 120.0,
    Montant_Remise: 10.0,
    Montant_Livraison: 8.0,
    a_code_promo: 0,
    Type_client: 'Particulier',
    ville_client: 'Tunis',
    prix_catalogue: 130.0,
    En_Promo: 0,
    canal_produit: 'Online',
    categorie: 'Electronique',
    type_vente: 'B2C',
    type_paiement: 'Carte',
    Annee: 2025,
    Mois: 6,
    Trimestre: 2,
    Semestre: 1,
    est_saison_haute: 1
  };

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

    this.pred.regress([this.form]).subscribe({
      next: (res) => {
        this.result = res;
        this.loading = false;
        this.cdr.detectChanges();
        const user = this.auth.getUser();
        this.pred.saveResult({
          user_id: user.user_id,
          model_type: 'regression',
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

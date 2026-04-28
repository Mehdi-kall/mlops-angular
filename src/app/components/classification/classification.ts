import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PredictionService } from '../../services/prediction';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-classification',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './classification.html',
  styleUrl: './classification.css'
})
export class Classification {
  loading = false;
  result: any = null;
  error = '';

  form = {
    Client_PK: 1,
    Type_client: 'Particulier',
    ville_client: 'Tunis',
    recence_jours: 30,
    nb_commandes: 3,
    nb_factures_b2b: 0,
    nb_commandes_b2c: 3,
    panier_moyen: 150,
    max_commande: 300,
    min_commande: 50,
    variabilite_commandes: 250,
    montant_total: 450,
    remise_moyenne: 10,
    livraison_moyenne: 8,
    total_quantite: 9,
    nb_produits_distincts: 5,
    nb_categories: 3,
    ca_saison_haute: 200,
    paiement_dominant: 'Carte',
    type_vente_dominant: 'B2C'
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

    this.pred.classify([this.form]).subscribe({
      next: (res) => {
        this.result = res;
        this.loading = false;
        this.cdr.detectChanges();

        const user = this.auth.getUser();
        this.pred.saveResult({
          user_id: user.user_id,
          model_type: 'classification',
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

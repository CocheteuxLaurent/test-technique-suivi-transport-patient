import { HttpErrorResponse } from "@angular/common/http";
import { Component, effect, signal, inject, untracked } from "@angular/core";
import { FormsModule } from "@angular/forms";
import type { Observable } from "rxjs";
import type { Position, Resultat, VueSimulation } from "../services/modeles";
import { SimulationService } from "../services/simulation.service";
import { SuiviService } from "../services/suivi.service";
import { isArrayLike } from "rxjs/internal/util/isArrayLike";

const LIBELLES: Record<Resultat, string> = {
    ACCEPTEE: 'Acceptée',
    DOUBLON: 'Doublon, ignorée',
    EN_RETARD: 'En retard, ignorée',
}

@Component({
    selector: 'app-panneau-simulateur',
    imports: [FormsModule],
    templateUrl: './panneau-simulateur.html'
})

export class PanneauSimulateur {
    private readonly simulation = inject(SimulationService);
    protected readonly libelles = LIBELLES;
    protected readonly vue = signal<VueSimulation | null>(null);
    protected readonly brouillon = signal<Position[]>([]);
    protected readonly modifie = signal(false);
    protected readonly enCours = signal(false);
    protected readonly erreur = signal('');

    constructor() {
        const suivi = inject(SuiviService);
        effect(() => {
            suivi.etat();
            untracked(() => this.rafraichir());
        });
    }

    protected suivant() {
        this.executer(this.simulation.suivant());
    }
    protected reinitialiser() {
        this.executer(this.simulation.reinitialiser());
    }
    protected appliquer() {
        this.executer(this.simulation.remplacer(this.brouillon()));
    }
    protected annuler() {
        this.charger(this.vue()!);
    }
    private rafraichir() {
        this.simulation.lire().subscribe({
            next: (vue) => {
                if (this.modifie()) {
                    this.vue.set(vue);
                } else {
                    this.charger(vue);
                }
            },
            error: () => { },
        });
    }

    private executer(requete: Observable<VueSimulation>) {
        this.enCours.set(true);
        this.erreur.set('');
        requete.subscribe({
            next: (vue) => {
                this.charger(vue);
                this.enCours.set(false);
            },
            error: (reponse: HttpErrorResponse) => {
                const message = reponse.error?.message;
                this.erreur.set(Array.isArray(message) ? message.join(', ') : (message ?? 'Serveur indisponible'));
                this.enCours.set(false);
            },
        });
    }
    private charger(vue: VueSimulation) {
        this.vue.set(vue);
        this.brouillon.set(vue.points.map((p) => ({ ...p })));
        this.modifie.set(false);
    }
}
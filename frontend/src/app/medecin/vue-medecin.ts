import { Component, computed, inject } from "@angular/core";
import type { Statut } from "../services/modeles";
import { SuiviService } from "../services/suivi.service";
import { CartePatient } from './carte-patient';

const LIBELLES: Record<Statut, string> = {
    EN_ATTENTE: 'En attente du signal',
    SUR_PLACE: 'Sur place',
    EN_ROUTE: 'En route',
    ARRIVE_BIENTOT: 'Arrive bientôt',
};

@Component({
    selector: 'app-vue-medecin',
    imports: [CartePatient],
    template: `
        <section>
        <h1>Suivi du patient</h1>

            @if (!suivi.connecte()) {
                <p class="alerte hors-ligne" role="alert" >
                    Connexion au serveur perdue: la position affichée peut ne plus être à jour. 
                </p>
            }
            @if (suivi.etat(); as etat) {
                @if (etat.notification; as notification) {
                    <p class="alerte notification" role="alert"><strong>{{notification.message}} </strong> (reçu à {{notification.heure}}) </p >
                }
        <p class="statut" > {{ libelles[etat.statut] }}</p>
        <p class="discret" >
                @if (derniereMesure(); as heure) {
                    Dernière position mesurée à {{heure}}
                } @else {
                    Aucune position reçue
                }
        </p>
        <app-carte-patient [etat]="etat" />
    }
    </section>
    `,
})


export class VueMedecin {
    protected readonly suivi = inject(SuiviService);
    protected readonly libelles = LIBELLES;
    protected readonly derniereMesure = computed(() => this.suivi.etat()?.chemin.at(-1)?.heureMesure);
}
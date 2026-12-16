import { Injectable } from '@nestjs/common';
import { BehaviorSubject } from 'rxjs';
import { appliquerReception, etatInitial } from './suivi.regles.js';
import type { EtatSuivi, Statut, Position, Resultat } from './suivi.types.ts';

@Injectable()
export class SuiviService {
    private readonly etat$ = new BehaviorSubject<EtatSuivi>(etatInitial());

    get etat(): EtatSuivi {
        return this.etat$.value;
    }

    changements() {
        return this.etat$.asObservable();
    }

    recevoir(position: Position): { resultat: Resultat; statut: Statut } {
        const { etat, resultat } = appliquerReception(this.etat, position);
        this.etat$.next(etat);
        return { resultat, statut: etat.statut };
    }

    reinitialiser(): void {
        this.etat$.next(etatInitial());
    }
}
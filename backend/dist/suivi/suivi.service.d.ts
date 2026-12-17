import type { EtatSuivi, Statut, Position, Resultat } from './suivi.types.ts';
export declare class SuiviService {
    private readonly etat$;
    get etat(): EtatSuivi;
    changements(): import("rxjs").Observable<EtatSuivi>;
    recevoir(position: Position): {
        resultat: Resultat;
        statut: Statut;
    };
    reinitialiser(): void;
}

import type { Coordonnees, EtatSuivi, Position, Resultat } from './suivi.types.js';
export declare function distanceEnMetres(a: Coordonnees, b: Coordonnees): number;
export declare function etatInitial(): EtatSuivi;
export declare function verifierReception(chemin: Position[], position: Position): Resultat;
export declare function appliquerReception(etat: EtatSuivi, position: Position): {
    etat: EtatSuivi;
    resultat: Resultat;
};

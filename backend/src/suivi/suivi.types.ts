// Liste des statuts possibles pour le suivi d'un scénario
export type Statut = 'EN_ATTENTE' | 'SUR_PLACE' | 'EN_ROUTE' | 'ARRIVE_BIENTOT';

export type Resultat = 'ACCEPTEE' | 'DOUBLON' | 'EN_RETARD';

export interface Coordonnees {
    latitude: number;
    longitude: number;
}

export interface Position extends Coordonnees {
    heureMesure: string;
    heureReception: string;
}

export interface EtatSuivi {
    statut: Statut;
    priseEnCharge: Coordonnees;
    hopital: Coordonnees;
    chemin: Position[];
    notification: { message: string; heure: string } | null;
    historiqueReception: (Position & { resultat: Resultat })[];
}
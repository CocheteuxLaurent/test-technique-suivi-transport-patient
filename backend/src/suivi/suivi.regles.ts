import {
    HOPITAL,
    MESSAGE_ARRIVEE,
    PRISE_EN_CHARGE,
    RAYON_APPROCHE_M,
    RAYON_DEPART_M,
} from './suivi.constantes';
import type { Coordonnees, EtatSuivi, Statut, Position, Resultat } from './suivi.types.js';

const RAYON_TERRE_M = 6371000; // rayon de la terre en mètres

function enRadians(degres: number): number {
    return (degres * Math.PI) / 180;
}

export function distanceEnMetres(a: Coordonnees, b: Coordonnees): number {
    const ecartLatitude = enRadians(b.latitude - a.latitude);
    const ecartLongitude = enRadians(b.longitude - a.longitude);

    const h = Math.sin(ecartLatitude / 2) ** 2 + Math.cos(enRadians(a.latitude)) *
        Math.cos(enRadians(b.latitude)) * Math.sin(ecartLongitude / 2) ** 2;

    return 2 * RAYON_TERRE_M * Math.asin(Math.sqrt(h));
}

export function etatInitial(): EtatSuivi {
    return {
        statut: 'EN_ATTENTE',
        priseEnCharge: PRISE_EN_CHARGE,
        hopital: HOPITAL,
        chemin: [],
        notification: null,
        historiqueReception: [],
    };
}

export function verifierReception(chemin: Position[], position: Position): Resultat {
    const dejaRecue = chemin.some(
        (p) => p.heureMesure === position.heureMesure &&
            p.latitude === position.latitude && p.longitude === position.longitude
    );

    if (dejaRecue) {
        return 'DOUBLON';
    }

    const derniere = chemin.at(-1);
    if (derniere && position.heureMesure <= derniere.heureMesure) {
        return 'EN_RETARD';
    }

    return 'ACCEPTEE';
}

function calculerStatut(ancien: Statut, position: Coordonnees): Statut {
    if (ancien === 'ARRIVE_BIENTOT') {
        return 'ARRIVE_BIENTOT';
    }

    if (distanceEnMetres(position, HOPITAL) < RAYON_APPROCHE_M) {
        return 'ARRIVE_BIENTOT';
    }

    if (distanceEnMetres(position, PRISE_EN_CHARGE) > RAYON_DEPART_M) {
        return 'EN_ROUTE';
    }

    if (ancien === 'EN_ROUTE') {
        return 'EN_ROUTE';
    }

    return 'SUR_PLACE';
}

export function appliquerReception(etat: EtatSuivi, position: Position): { etat: EtatSuivi; resultat: Resultat } {
    const resultat = verifierReception(etat.chemin, position);
    const historiqueReception = [...etat.historiqueReception, { ...position, resultat }];

    if (resultat !== 'ACCEPTEE') {
        return { etat: { ...etat, historiqueReception }, resultat };
    }

    const statut = calculerStatut(etat.statut, position);

    let notification = etat.notification;

    if (statut === 'ARRIVE_BIENTOT' && etat.statut !== 'ARRIVE_BIENTOT') {
        notification = { message: MESSAGE_ARRIVEE, heure: position.heureReception };
    }

    const chemin = [...etat.chemin, position];
    return { etat: { ...etat, statut, notification, chemin, historiqueReception }, resultat };
}
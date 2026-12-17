"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.distanceEnMetres = distanceEnMetres;
exports.etatInitial = etatInitial;
exports.verifierReception = verifierReception;
exports.appliquerReception = appliquerReception;
const suivi_constantes_1 = require("./suivi.constantes");
const RAYON_TERRE_M = 6371000;
function enRadians(degres) {
    return (degres * Math.PI) / 180;
}
function distanceEnMetres(a, b) {
    const ecartLatitude = enRadians(b.latitude - a.latitude);
    const ecartLongitude = enRadians(b.longitude - a.longitude);
    const h = Math.sin(ecartLatitude / 2) ** 2 + Math.cos(enRadians(a.latitude)) *
        Math.cos(enRadians(b.latitude)) * Math.sin(ecartLongitude / 2) ** 2;
    return 2 * RAYON_TERRE_M * Math.asin(Math.sqrt(h));
}
function etatInitial() {
    return {
        statut: 'EN_ATTENTE',
        priseEnCharge: suivi_constantes_1.PRISE_EN_CHARGE,
        hopital: suivi_constantes_1.HOPITAL,
        chemin: [],
        notification: null,
        historiqueReception: [],
    };
}
function verifierReception(chemin, position) {
    const dejaRecue = chemin.some((p) => p.heureMesure === position.heureMesure &&
        p.latitude === position.latitude && p.longitude === position.longitude);
    if (dejaRecue) {
        return 'DOUBLON';
    }
    const derniere = chemin.at(-1);
    if (derniere && position.heureMesure <= derniere.heureMesure) {
        return 'EN_RETARD';
    }
    return 'ACCEPTEE';
}
function calculerStatut(ancien, position) {
    if (ancien === 'ARRIVE_BIENTOT') {
        return 'ARRIVE_BIENTOT';
    }
    if (distanceEnMetres(position, suivi_constantes_1.HOPITAL) < suivi_constantes_1.RAYON_APPROCHE_M) {
        return 'ARRIVE_BIENTOT';
    }
    if (distanceEnMetres(position, suivi_constantes_1.PRISE_EN_CHARGE) > suivi_constantes_1.RAYON_DEPART_M) {
        return 'EN_ROUTE';
    }
    if (ancien === 'EN_ROUTE') {
        return 'EN_ROUTE';
    }
    return 'SUR_PLACE';
}
function appliquerReception(etat, position) {
    const resultat = verifierReception(etat.chemin, position);
    const historiqueReception = [...etat.historiqueReception, { ...position, resultat }];
    if (resultat !== 'ACCEPTEE') {
        return { etat: { ...etat, historiqueReception }, resultat };
    }
    const statut = calculerStatut(etat.statut, position);
    let notification = etat.notification;
    if (statut === 'ARRIVE_BIENTOT' && etat.statut !== 'ARRIVE_BIENTOT') {
        notification = { message: suivi_constantes_1.MESSAGE_ARRIVEE, heure: position.heureReception };
    }
    const chemin = [...etat.chemin, position];
    return { etat: { ...etat, statut, notification, chemin, historiqueReception }, resultat };
}
//# sourceMappingURL=suivi.regles.js.map
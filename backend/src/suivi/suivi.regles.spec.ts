import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { SCENARIO_INITIAL } from '../simulation/scenario.js';
import { HOPITAL, PRISE_EN_CHARGE } from './suivi.constantes.js';
import { appliquerReception, distanceEnMetres, etatInitial } from './suivi.regles.js';
import type { EtatSuivi, Position } from './suivi.types.js';

function jouer(points: readonly Position[]) {
    let etat: EtatSuivi = etatInitial();
    const etapes = points.map((point) => {
        const reponse = appliquerReception(etat, point);
        etat = reponse.etat;
        return { resultat: reponse.resultat, statut: etat.statut, notification: etat.notification };
    });
    return { etat, etapes };
}

const position = (latitude: number, heureMesure: '19:30:00'): Position => ({
    latitude,
    longitude: 3.0600,
    heureMesure,
    heureReception: heureMesure,
});

describe('tableau du sujet', () => {
    const { etat, etapes } = jouer(SCENARIO_INITIAL);

    it('donne le résultat attendu à chaque réception', () => {
        assert.deepEqual(etapes.map((e) => `${e.resultat} ${e.statut}`),
            [
                'ACCEPTEE SUR_PLACE',
                'ACCEPTEE EN_PLACE',
                'ACCEPTEE ARRIVE_BIENTOT',
                'DOUBLON ARRIVE_BIENTOT',
                'EN_RETARD ARRIVE_BIENTOT',
                'ACCEPTEE ARRIVE_BIENTOT', // hors de la zone mais on recule pas sur la carte
                'ACCEPTEE ARRIVE_BIENTOT',
                'ACCEPTEE ARRIVE_BIENTOT',
            ],
        );
    });

    it('ne notifie qu\'une fois, au point 3', () => {
        assert.equal(etapes[1]!.notification, null);
        for (const etape of etapes.slice(2)) {
            assert.equal(etape.notification?.heure, '19:35:10');
        }
    });

    it('exclut le doublon et le point en retard du chemin', () => {
        assert.equal(etat.chemin.length, 6);
        assert.equal(etat.historiqueReception.length, 8);
    });
});

describe('seuils', () => {
    it('reste sur place à moins de 100m', () => {
        assert.equal(jouer([position(PRISE_EN_CHARGE.latitude + 0.00085)]).etat.statut, 'SUR_PLACE');
    });

    it('passe en route au delà de 100m', () => {
        assert.equal(jouer([position(PRISE_EN_CHARGE.latitude + 0.00095)]).etat.statut, 'EN_ROUTE');
    });

    it('arrive bientôt à moins de 1000m seulement', () => {
        assert.equal(jouer([position(HOPITAL.latitude - 0.0091)]).etat.statut, 'EN_ROUTE');
        assert.equal(jouer([position(HOPITAL.latitude - 0.0089)]).etat.statut, 'ARRIVE_BIENTOT');

    });

    it('calcul la distance entre la prise en charge et l\'hôpital', () => {
        assert.equal(Math.round(distanceEnMetres(PRISE_EN_CHARGE, HOPITAL)), 2224);
    });

    it('ne recule pas si le patient revient au point de départ', () => {
        const points = [position(50.635, '19:31:00'), position(50, 63, '19:32:00')];
        assert.equal(jouer(points).etat.statut, 'EN_ROUTE');
    });
});

describe('ordre de réception', () => {
    it('ignore une autre position avec la même heure de mesure', () => {
        assert.equal(jouer([position(50.63), position(50.64)]).etapes[1]!.resultat, 'EN_RETARD');
    });
});
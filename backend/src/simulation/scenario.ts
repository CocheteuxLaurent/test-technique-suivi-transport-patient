import type { Position } from '../suivi/suivi.types.js';

function point(heureReception: string, heureMesure: string, latitude: number, longitude: number): Position {
    return {
        heureReception,
        heureMesure,
        latitude,
        longitude
    };
}

export const SCENARIO_INITIAL: readonly Position[] = [
    //readonly pour que le scénario initial ne soit pas modifié
    point('19:30:10', '19:30:10', 50.6300, 3.0600),
    point('19:32:10', '19:32:00', 50.6350, 3.0600),
    point('19:35:10', '19:35:00', 50.6420, 3.0600),
    point('19:35:10', '19:35:00', 50.6420, 3.0600), // mesure en doublon
    point('19:35:20', '19:33:00', 50.6380, 3.0630), // mesure en retard
    point('19:36:10', '19:36:00', 50.6405, 3.0600),
    point('19:37:10', '19:37:00', 50.6430, 3.0600),
    point('19:40:10', '19:40:00', 50.6500, 3.0600),
];
import { SuiviService } from '../suivi/suivi.service';
import type { Position, Resultat } from '../suivi/suivi.types.js';
export interface VueSimulation {
    points: Position[];
    nombreSimuler: number;
    resultat: Resultat[];
}
export declare class SimulationService {
    private readonly suiviService;
    private points;
    private resultats;
    constructor(suiviService: SuiviService);
    lire(): VueSimulation;
    suivant(): VueSimulation;
    remplacer(points: Position[]): VueSimulation;
    reinitialiser(): VueSimulation;
}

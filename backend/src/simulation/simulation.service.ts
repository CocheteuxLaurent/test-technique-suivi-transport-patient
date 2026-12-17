import { ConflictException, Injectable } from '@nestjs/common';
import { SuiviService } from '../suivi/suivi.service';
import type { Position, Resultat } from '../suivi/suivi.types.js';
import { SCENARIO_INITIAL } from './scenario.js';

// ce que le simulateur recoit
export interface VueSimulation {
    points: Position[];
    nombreSimuler: number;
    resultat: Resultat[];
}

@Injectable()
export class SimulationService {
    private points: Position[] = SCENARIO_INITIAL.map((p) => ({ ...p })); // copie du scénario initial
    private resultats: Resultat[] = []; // tableau des résultats simulés

    constructor(private readonly suiviService: SuiviService) { }

    lire(): VueSimulation {
        return {
            points: this.points,
            nombreSimuler: this.points.length,
            resultat: this.resultats
        };
    }

    suivant(): VueSimulation {
        const point = this.points[this.resultats.length];
        if (!point) {
            throw new ConflictException('Plus de points à simuler');
        }
        this.resultats = [...this.resultats, this.suiviService.recevoir(point).resultat];
        return this.lire();
    }

    remplacer(points: Position[]): VueSimulation {
        this.points = points.map((p) => ({ ...p }));
        return this.reinitialiser();
    }

    reinitialiser(): VueSimulation {
        this.resultats = [];
        this.suiviService.reinitialiser();
        return this.lire();
    }
}
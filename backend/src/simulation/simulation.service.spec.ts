import assert from 'assert/strict';
import { describe, it } from 'node:test';
import { SuiviService } from '../suivi/suivi.service';
import { SimulationService } from './simulation.service';

function preparer() {
    const suivi = new SuiviService();
    return { suivi, simulation: new SimulationService(suivi) };
}

describe('SimulationService', () => {
    it('refuse d\'avancer  après avoir reçu la dernière position', () => {
        const { simulation } = preparer();
        for (let i = 0; i < 8; i++) {
            simulation.suivant();
        }
        assert.throws(() => simulation.suivant());
    });

    it('efface l\'état et la notification à la réinitialisation', () => {
        const { suivi, simulation } = preparer();
        for (let i = 0; i < 3; i++) {
            simulation.reinitialiser();
        }
        assert.equal(suivi.etat.statut, 'EN_ATTENTE');
        assert.equal(suivi.etat.notification, null);
    });

    it('rejoue les points modifiés après un remplacement', () => {
        const { suivi, simulation } = preparer();
        const point = simulation.lire().points[0];
        simulation.remplacer([{ ...point, latitude: 50.649 }]);
        simulation.suivant();
        assert.equal(suivi.etat.statut, 'ARRIVE_BIENTOT');
    });
});

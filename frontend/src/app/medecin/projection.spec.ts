import { creerProjection } from './projection';

describe('creerProjection', () => {
    const priseEnCharge = { latitude: 50.63, longitude: 3.06 };
    const hopital = { latitude: 50.65, longitude: 3.06 };

    it('place l\'hôpital, au nord, au dessus du lieu de la prise en charge', () => {
        const projeter = creerProjection([priseEnCharge, hopital], 600, 60);
        expect(projeter(hopital).y).toBeCloseTo(60);
        expect(projeter(priseEnCharge).y).toBeCloseTo(540);
        expect(projeter(priseEnCharge).x).toBeCloseTo(300);
    });

    it('marche aussi avec un seul point', () => {
        expect(creerProjection([priseEnCharge], 600, 60)(priseEnCharge)).toEqual({ x: 300, y: 300 });
    });
});
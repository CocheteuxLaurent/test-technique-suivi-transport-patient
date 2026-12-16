import 'reflect-metadata';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { PositionDto } from './position.dto';

const validation = new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true });
const valider = (corps: object) => validation.transform(corps, { type: 'body', metatype: PositionDto });

const correcte = { latitude: 50.63, longitude: 3.06, heureMesure: '19:30:00', heureReception: '19:30:10' };

describe('Validation d\'une position', () => {
    it('accepte une position correcte', async () => {
        assert.deepEqual({ ...(await valider(correcte)) }, correcte);
    });

    const incorrectes: [string, object][] = [
        ['latitude hors limites', { ...correcte, latitude: 91 }],
        ['longitude hors limites', { ...correcte, longitude: -181 }],
        ['latitude envoyée en texte', { ...correcte, latitude: 50.63 }],
        ['heure de mesure impossible', { ...correcte, heureMesure: '25:00:00' }],
        ['heure de réception mal écrite', { ...correcte, heureReception: '19h30' }],
        ['champ inconnu', { ...correcte, vitesse: 50 }],
    ];

    for (const [nom, corps] of incorrectes) {
        it(`refuse : ${nom}`, async () => {
            await assert.rejects(valider(corps), BadRequestException);
        });
    }
});

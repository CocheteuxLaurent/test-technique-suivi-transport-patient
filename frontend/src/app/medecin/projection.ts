import type { Coordonnees } from "../services/modeles";

export function creerProjection(points: Coordonnees[], taille: number, marge: number) {
    const correction = Math.cos((points[0]!.latitude * Math.PI) / 180);
    const xs = points.map((p) => p.longitude * correction);
    const ys = points.map((p) => p.latitude);
    const centreX = (Math.min(...xs) + Math.max(...xs)) / 2;
    const centreY = (Math.min(...ys) + Math.max(...ys)) / 2;
    const etendue = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 0.002);
    const echelle = (taille - 2 * marge) / etendue;
    return (p: Coordonnees) => ({
        x: taille / 2 + (p.longitude * correction - centreX) * echelle,
        y: taille / 2 - (p.latitude - centreY) * echelle,
    });
}
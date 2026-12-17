import { Component, computed, input } from "@angular/core";
import { EtatSuivi } from "../services/modeles";
import { creerProjection } from './projection';

@Component({
    selector: 'app-carte-patient',
    template: `
        <svg viewBox="0 0 600 600" role = "img" aria-label="Carte du transport" >
            @if (chemin().length > 1) {
                <polyline class="chemin"[attr.points] = "ligne()" />
            }
            @for (point of chemin(); track $index) {
                <circle class="etape"[attr.cx] = "point.x"[attr.cy] = "point.y"  r = "4" />
            }

            <rect  class="prise-en-charge" [attr.x] = "priseEnCharge().x - 9" [attr.y] = "priseEnCharge().y - 9"  width = "18" height = "18" />
                <text [attr.x]="priseEnCharge().x + 18" [attr.y] = "priseEnCharge().y + 5" > Prise en charge </text>
            <rect class="hopital" [attr.x] = "hopital().x - 11" [attr.y] = "hopital().y - 11" width = "22" height = "22" />
                <text [attr.x]="hopital().x + 18" [attr.y] = "hopital().y + 5" > Hôpital </text>
            @if (patient(); as p) {
                <circle class="patient" [attr.cx] = "p.x" [attr.cy] = "p.y" r = "10" />
                <text [attr.x]="p.x - 18" [attr.y] = "p.y + 5" text-anchor="end" > Patient </text>
            }
        </svg>
        `,

    styles: `
        svg { 
            display: block; 
            width: 100%; 
            max-height: 480px; 
            background: #f1f5f9; 
            border-radius: 8px; 
        } 
        text { 
            font-size: 16px; 
            fill: #334155; 
        }
        .chemin { 
            fill: none; 
            stroke: #2563eb; 
            stroke-width: 4; 
            stroke-linejoin: round; 
        }
        .etape { 
            fill: #2563eb; 
        }
        .prise-en-charge { 
            fill: #64748b; 
        }
        .hopital { 
            fill: #dc2626; 
        }
        .patient { 
            fill: #2563eb; 
            stroke: #fff; 
            stroke-width: 3; 
        }
    `,
})

export class CartePatient {
    readonly etat = input.required<EtatSuivi>();
    private readonly projeter = computed(() => {
        const { priseEnCharge, hopital, chemin } = this.etat();
        return creerProjection([priseEnCharge, hopital, ...chemin], 600, 70);
    });

    protected readonly priseEnCharge = computed(() => this.projeter()(this.etat().priseEnCharge));
    protected readonly hopital = computed(() => this.projeter()(this.etat().hopital));
    protected readonly chemin = computed(() => this.etat().chemin.map((p) => this.projeter()(p)));
    protected readonly patient = computed(() => this.chemin().at(-1));
    protected readonly ligne = computed(() => this.chemin().map((p) => `${p.x},${p.y}`).join(' '));
}
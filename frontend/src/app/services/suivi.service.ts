import { DestroyRef, Injectable, inject, signal } from "@angular/core";
import type { EtatSuivi } from "./modeles";

@Injectable({ providedIn: 'root' })
export class SuiviService {
    readonly etat = signal<EtatSuivi | null>(null);
    readonly connecte = signal(false);

    private source?: EventSource;
    private nouvelEssai?: ReturnType<typeof setTimeout>;

    constructor() {
        this.seConnecter();
        inject(DestroyRef).onDestroy(() => {
            clearTimeout(this.nouvelEssai);
            this.source?.close();
        });
    }

    private seConnecter(): void {
        const source = new EventSource('/api/suivi/flux');
        this.source = source;
        source.onmessage = (evenement) => {
            this.etat.set(JSON.parse(evenement.data));
            this.connecte.set(true);
        };
        source.onerror = () => {
            this.connecte.set(false);
            if (source.readyState === EventSource.CLOSED) {
                this.nouvelEssai = setTimeout(() => this.seConnecter(), 2000);
            }
        };
    }
}
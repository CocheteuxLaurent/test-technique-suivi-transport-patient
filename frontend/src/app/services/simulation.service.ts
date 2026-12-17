import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import type { Position, VueSimulation } from "./modeles";

@Injectable({ providedIn: 'root' })
export class SimulationService {
    private readonly http = inject(HttpClient);
    private readonly url = '/api/simulation';

    lire() {
        return this.http.get<VueSimulation>(this.url);
    }

    suivant() {
        return this.http.post<VueSimulation>(`${this.url}/suivant`, {});
    }

    reinitialiser() {
        return this.http.post<VueSimulation>(`${this.url}/reinitialiser`, {});
    }

    remplacer(points: Position[]) {
        return this.http.put<VueSimulation>(this.url, { positions: points });
    }
}

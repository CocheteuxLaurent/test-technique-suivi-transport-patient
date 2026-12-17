import { PositionDto } from "./position.dto.js";
import { SuiviService } from "./suivi.service.js";
export declare class SuiviController {
    private readonly suivi;
    constructor(suivi: SuiviService);
    recevoir(position: PositionDto): {
        resultat: import("./suivi.types.js").Resultat;
        statut: import("./suivi.types.js").Statut;
    };
    etatActuel(): import("./suivi.types.js").EtatSuivi;
    flux(): import("rxjs").Observable<{
        data: import("./suivi.types.js").EtatSuivi;
    }>;
}

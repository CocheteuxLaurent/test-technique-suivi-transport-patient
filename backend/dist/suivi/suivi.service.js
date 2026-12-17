"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuiviService = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
const suivi_regles_js_1 = require("./suivi.regles.js");
let SuiviService = class SuiviService {
    etat$ = new rxjs_1.BehaviorSubject((0, suivi_regles_js_1.etatInitial)());
    get etat() {
        return this.etat$.value;
    }
    changements() {
        return this.etat$.asObservable();
    }
    recevoir(position) {
        const { etat, resultat } = (0, suivi_regles_js_1.appliquerReception)(this.etat, position);
        this.etat$.next(etat);
        return { resultat, statut: etat.statut };
    }
    reinitialiser() {
        this.etat$.next((0, suivi_regles_js_1.etatInitial)());
    }
};
exports.SuiviService = SuiviService;
exports.SuiviService = SuiviService = __decorate([
    (0, common_1.Injectable)()
], SuiviService);
//# sourceMappingURL=suivi.service.js.map
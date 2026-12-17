"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SimulationService = void 0;
const common_1 = require("@nestjs/common");
const suivi_service_1 = require("../suivi/suivi.service");
const scenario_js_1 = require("./scenario.js");
let SimulationService = class SimulationService {
    suiviService;
    points = scenario_js_1.SCENARIO_INITIAL.map((p) => ({ ...p }));
    resultats = [];
    constructor(suiviService) {
        this.suiviService = suiviService;
    }
    lire() {
        return {
            points: this.points,
            nombreSimuler: this.points.length,
            resultat: this.resultats
        };
    }
    suivant() {
        const point = this.points[this.resultats.length];
        if (!point) {
            throw new common_1.ConflictException('Plus de points à simuler');
        }
        this.resultats = [...this.resultats, this.suiviService.recevoir(point).resultat];
        return this.lire();
    }
    remplacer(points) {
        this.points = points.map((p) => ({ ...p }));
        return this.reinitialiser();
    }
    reinitialiser() {
        this.resultats = [];
        this.suiviService.reinitialiser();
        return this.lire();
    }
};
exports.SimulationService = SimulationService;
exports.SimulationService = SimulationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [suivi_service_1.SuiviService])
], SimulationService);
//# sourceMappingURL=simulation.service.js.map
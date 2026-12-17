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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SimulationController = void 0;
const common_1 = require("@nestjs/common");
const scenario_dto_1 = require("./scenario.dto");
const simulation_service_1 = require("./simulation.service");
let SimulationController = class SimulationController {
    simulationService;
    constructor(simulationService) {
        this.simulationService = simulationService;
    }
    lire() {
        return this.simulationService.lire();
    }
    suivant() {
        return this.simulationService.suivant();
    }
    remplacer(scenarioDto) {
        return this.simulationService.remplacer(scenarioDto.positions);
    }
    reinitialiser() {
        return this.simulationService.reinitialiser();
    }
};
exports.SimulationController = SimulationController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Object)
], SimulationController.prototype, "lire", null);
__decorate([
    (0, common_1.Post)('suivant'),
    (0, common_1.HttpCode)(200),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SimulationController.prototype, "suivant", null);
__decorate([
    (0, common_1.Put)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [scenario_dto_1.ScenarioDto]),
    __metadata("design:returntype", void 0)
], SimulationController.prototype, "remplacer", null);
__decorate([
    (0, common_1.Post)('reinitialiser'),
    (0, common_1.HttpCode)(200),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SimulationController.prototype, "reinitialiser", null);
exports.SimulationController = SimulationController = __decorate([
    (0, common_1.Controller)('simulation'),
    __metadata("design:paramtypes", [simulation_service_1.SimulationService])
], SimulationController);
//# sourceMappingURL=simulation.controller.js.map
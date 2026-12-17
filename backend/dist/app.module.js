"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const simulation_controller_js_1 = require("./simulation/simulation.controller.js");
const simulation_service_js_1 = require("./simulation/simulation.service.js");
const suivi_controller_1 = require("./suivi/suivi.controller");
const suivi_service_1 = require("./suivi/suivi.service");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [],
        controllers: [suivi_controller_1.SuiviController, simulation_controller_js_1.SimulationController],
        providers: [suivi_service_1.SuiviService, simulation_service_js_1.SimulationService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map
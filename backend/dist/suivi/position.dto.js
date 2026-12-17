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
exports.PositionDto = void 0;
const class_validator_1 = require("class-validator");
const FORMAT_HEURE = /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/;
const MESSAGE_HEURE = { message: '$property doit être au format HH:mm:ss' };
class PositionDto {
    latitude;
    longitude;
    heureMesure;
    heureReception;
}
exports.PositionDto = PositionDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsLatitude)(),
    __metadata("design:type", Number)
], PositionDto.prototype, "latitude", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsLongitude)(),
    __metadata("design:type", Number)
], PositionDto.prototype, "longitude", void 0);
__decorate([
    (0, class_validator_1.Matches)(FORMAT_HEURE, MESSAGE_HEURE),
    __metadata("design:type", String)
], PositionDto.prototype, "heureMesure", void 0);
__decorate([
    (0, class_validator_1.Matches)(FORMAT_HEURE, MESSAGE_HEURE),
    __metadata("design:type", String)
], PositionDto.prototype, "heureReception", void 0);
//# sourceMappingURL=position.dto.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SCENARIO_INITIAL = void 0;
function point(heureReception, heureMesure, latitude, longitude) {
    return {
        heureReception,
        heureMesure,
        latitude,
        longitude
    };
}
exports.SCENARIO_INITIAL = [
    point('19:30:10', '19:30:10', 50.6300, 3.0600),
    point('19:32:10', '19:32:00', 50.6350, 3.0600),
    point('19:35:10', '19:35:00', 50.6420, 3.0600),
    point('19:35:10', '19:35:00', 50.6420, 3.0600),
    point('19:35:20', '19:33:00', 50.6380, 3.0630),
    point('19:36:10', '19:36:00', 50.6405, 3.0600),
    point('19:37:10', '19:37:00', 50.6430, 3.0600),
    point('19:40:10', '19:40:00', 50.6500, 3.0600),
];
//# sourceMappingURL=scenario.js.map
import { ScenarioDto } from './scenario.dto';
import { SimulationService, type VueSimulation } from './simulation.service';
export declare class SimulationController {
    private readonly simulationService;
    constructor(simulationService: SimulationService);
    lire(): VueSimulation;
    suivant(): VueSimulation;
    remplacer(scenarioDto: ScenarioDto): VueSimulation;
    reinitialiser(): VueSimulation;
}

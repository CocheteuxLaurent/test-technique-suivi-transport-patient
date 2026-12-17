import { Body, Controller, Get, Post, Put, HttpCode } from '@nestjs/common';
import { ScenarioDto } from './scenario.dto';
import { SimulationService, type VueSimulation } from './simulation.service';

@Controller('simulation') // indique que ce contrôleur gère les routes commençant par /simulation
export class SimulationController {
    constructor(private readonly simulationService: SimulationService) { }

    @Get() // lis les positions du scénario et leur avancement
    lire(): VueSimulation {
        return this.simulationService.lire();
    }

    @Post('suivant') // avance le scénario d'une position
    @HttpCode(200) // indique que la réponse HTTP doit avoir le code 200 OK
    suivant() {
        return this.simulationService.suivant();
    }

    @Put() // modifier une position du scénario
    remplacer(@Body() scenarioDto: ScenarioDto) {
        return this.simulationService.remplacer(scenarioDto.positions);
    }

    @Post('reinitialiser') // réinitialise le scénario à sa position initiale
    @HttpCode(200) // indique que la réponse HTTP doit avoir le code 200 OK
    reinitialiser() {
        return this.simulationService.reinitialiser();
    }
}
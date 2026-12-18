import { Body, Controller, Get, Post, Put, HttpCode } from '@nestjs/common';
import { ScenarioDto } from './scenario.dto';
import { SimulationService, type VueSimulation } from './simulation.service';

@Controller('simulation')
export class SimulationController {
    constructor(private readonly simulationService: SimulationService) { }

    @Get()
    lire(): VueSimulation {
        return this.simulationService.lire();
    }

    @Post('suivant')
    @HttpCode(200)
    suivant() {
        return this.simulationService.suivant();
    }

    @Put()
    remplacer(@Body() scenarioDto: ScenarioDto) {
        return this.simulationService.remplacer(scenarioDto.positions);
    }

    @Post('reinitialiser')
    @HttpCode(200)
    reinitialiser() {
        return this.simulationService.reinitialiser();
    }
}
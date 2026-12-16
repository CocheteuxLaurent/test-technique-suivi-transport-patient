import { Module } from '@nestjs/common';
import { SimulationController } from './simulation/simulation.controller.js';
import { SimulationService } from './simulation/simulation.service.js';
import { SuiviController } from './suivi/suivi.controller';
import { SuiviService } from './suivi/suivi.service';

@Module({
  imports: [],
  controllers: [SuiviController, SimulationController],
  providers: [SuiviService, SimulationService],
})
export class AppModule { }

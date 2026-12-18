import { Module } from '@nestjs/common';
import { SimulationController } from './simulation/simulation.controller';
import { SimulationService } from './simulation/simulation.service';
import { SuiviController } from './suivi/suivi.controller';
import { SuiviService } from './suivi/suivi.service';

@Module({
  imports: [],
  controllers: [SuiviController, SimulationController],
  providers: [SuiviService, SimulationService],
})
export class AppModule { }

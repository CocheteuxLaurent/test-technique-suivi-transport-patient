import { Body, Controller, Get, Post, Sse } from "@nestjs/common";
import { map } from 'rxjs';
import { PositionDto } from "./position.dto.js";
import { SuiviService } from "./suivi.service.js";

@Controller()
export class SuiviController {
    constructor(private readonly suivi: SuiviService) { }

    @Post('positions')
    recevoir(@Body() position: PositionDto) {
        return this.suivi.recevoir({ ...position });
    }

    @Get('suivi')
    etatActuel() {
        return this.suivi.etat;
    }

    @Sse('suivi/flux')
    flux() {
        return this.suivi.changements().pipe(map((etat) => ({ data: etat })));
    }
}
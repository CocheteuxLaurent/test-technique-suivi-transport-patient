import { Type } from "class-transformer";
import { ArrayMaxSize, ArrayMinSize, IsArray, ValidateNested } from "class-validator";
import { PositionDto } from "../suivi/position.dto.js";

export class ScenarioDto {
    @IsArray() @ArrayMinSize(1) @ArrayMaxSize(100)
    @ValidateNested({ each: true })
    @Type(() => PositionDto)
    positions: PositionDto[];
}
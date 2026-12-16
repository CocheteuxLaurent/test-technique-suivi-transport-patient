import { IsLatitude, IsLongitude, IsNumber, Matches } from 'class-validator';

const FORMAT_HEURE = /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/;

const MESSAGE_HEURE = { message: '$property doit être au format HH:mm:ss' };

export class PositionDto {
    @IsNumber() @IsLatitude()
    latitude: number;

    @IsNumber() @IsLongitude()
    longitude: number;

    @Matches(FORMAT_HEURE, MESSAGE_HEURE)
    heureMesure: string;

    @Matches(FORMAT_HEURE, MESSAGE_HEURE)
    heureReception: string;
}
import { IsString, IsNumber, IsLatitude, IsLongitude } from "class-validator"

export class CreateReportDto {

    @IsNumber()
    price: number;

    @IsString()
    make: string;

    @IsString()
    model:string;

    @IsNumber()
    year: number;

    @IsNumber()
    mileage: number;

    @IsLongitude()
    lng: number;

    @IsLatitude()
    lat: number;
}

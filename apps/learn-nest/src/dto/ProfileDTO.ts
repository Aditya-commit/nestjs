import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class ProfileDTO {
    @IsString()
    name : string;

    @IsNumber()
    dob : number;

    @IsString()
    @IsNotEmpty()
    address : string
}
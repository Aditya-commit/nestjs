import { Injectable } from "@nestjs/common";
import { Type } from "class-transformer";
import { IsIn, IsNotEmpty , IsNumberString, IsString, Length } from "class-validator";

@Injectable()
export class verifyOtpDTO {
    // @IsNotEmpty()
    // @IsNumberString()
    // @Length(4 , 4 , {message : 'Otp can only contain 4 digits'})
    // @Type(()=>Number)
    // otp : number;

    @IsNumberString()
    @Length(4 , 4 , {message : 'Otp should contain four digits'})
    @IsNotEmpty()
    otp : string;

    @IsString()
    @IsNotEmpty()
    @IsIn(['email' , 'phone'] , { message : 'Invalid type value'})
    type : string;
}
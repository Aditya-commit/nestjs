import { IsEmail, IsString, Length } from "class-validator";

export class ValidationDTO {
    @Length(4 , 10)
    @IsString({message : 'Username can only contain string characters'})
    username :string;

    @IsString({message : 'Name can only contain string characters'})
    name : string;

    @IsEmail()
    email : string;
}
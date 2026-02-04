import { IsEmail, IsString } from "class-validator"

export class ResgisterDto{
    
    @IsString()
    fname: string
    
    @IsString()
    lname: string

    @IsEmail()
    email: string

    @IsString()
    password: string
}
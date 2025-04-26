import { IsNotEmpty } from "class-validator";

export class AuthDto {
    
}

export class LoginDto {
    @IsNotEmpty()
    email: string;

    @IsNotEmpty()
    password: string;
}

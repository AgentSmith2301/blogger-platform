import { CreateUserDto } from '../../dto/create-user.dto.js';
import { IsString, MaxLength, MinLength, Matches, IsNotEmpty } from 'class-validator';

export class CreateUserInputDto implements CreateUserDto {
    @Matches(/^[a-zA-Z0-9_-]*$/, {message: 'not valid login'})
    @MaxLength(10, {message: 'login is to long'}) 
    @MinLength(3, {message: 'login too short'})
    @IsString({message: 'login is not a string'})
    @IsNotEmpty({message: 'login is required'})
    login: string;
    
    @MaxLength(20, {message: 'password is to long'}) 
    @MinLength(6, {message: 'password too short'})
    @IsString({message: 'password is not a string'})
    @IsNotEmpty({message: 'password is required'})
    password: string;
    
    @Matches(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/, {message: 'not valid email'})
    @IsString({message: 'email is not a string'})
    @IsNotEmpty({message: 'email is required'})
    email: string;
}

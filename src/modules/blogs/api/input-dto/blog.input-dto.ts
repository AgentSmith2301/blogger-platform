import { IsString, MaxLength, MinLength, Matches, IsNotEmpty } from 'class-validator';
import { BlogDto } from '../../dto/blog.dto.js';

export class BlogInputDto implements BlogDto { // implements BlogDto
    @MaxLength(15, {message: 'name is to long'}) 
    @IsString({message: 'name is not a string'})
    @IsNotEmpty({message: 'name is required'})
    name: string;
    
    @MaxLength(500, {message: 'description is to long'}) 
    @IsString({message: 'description is not a string'})
    @IsNotEmpty({message: 'description is required'})
    description: string;
    
    @Matches(/^https:\/\/([a-zA-Z0-9_-]+\.)+[a-zA-Z0-9_-]+(\/[a-zA-Z0-9_-]+)*\/?$/, {message: 'not valid websiteUrl'})
    @MaxLength(500, {message: 'websiteUrl is to long'}) 
    @IsString({message: 'websiteUrl is not a string'})
    @IsNotEmpty({message: 'websiteUrl is required'})
    websiteUrl: string;
}









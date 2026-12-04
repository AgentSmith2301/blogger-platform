import { Injectable } from '@nestjs/common';
import { IsString, IsNotEmpty, IsOptional, IsEnum, MaxLength } from 'class-validator';
import { PostsDto } from '../../dto/posts.dto.js';

@Injectable()
export class PostsImputDto implements PostsDto {
    
    @MaxLength(30, {message: 'title is to long'})
    @IsString({message: 'title is not a string'})
    @IsNotEmpty({ message: 'title not by empty' })
    title: string;

    @MaxLength(100, {message: 'shortDescription is to long'})
    @IsString({message: 'shortDescription is not a string'})
    @IsNotEmpty({ message: 'shortDescription not by empty' })
    shortDescription: string;

    @MaxLength(1000, {message: 'content is to long'})
    @IsString({message: 'content is not a string'})
    @IsNotEmpty({ message: 'content not by empty' })
    content: string;

    @IsString({message: 'blogId is not a string'})
    @IsNotEmpty({ message: 'blogId not by empty' })
    blogId: string;
}

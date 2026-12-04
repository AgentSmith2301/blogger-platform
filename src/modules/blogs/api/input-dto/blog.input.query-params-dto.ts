import {IsString, IsNumber, IsInt, IsEnum} from 'class-validator';
import {Type} from 'class-transformer';
import { BaseQueryParams } from '../../../../core/dto/base.query-params.input-dto.js';
import { BlogSortBy } from './blog.sort.by.js';

export class BlogInputQueryParams extends BaseQueryParams {
    
    searchNameTerm: string | null = null ;
    @IsEnum(BlogSortBy, {message: 'not valide sort value'})
    sortBy: BlogSortBy = BlogSortBy.createdAt;
    
}
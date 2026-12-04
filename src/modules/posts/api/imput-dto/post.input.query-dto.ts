import {IsNumber, IsEnum} from 'class-validator'
import {Type} from 'class-transformer'
import { BaseQueryParams } from '../../../../core/dto/base.query-params.input-dto.js'
import { PostSortBy } from './post.sort.by.js'

export class PostQueryInfo extends BaseQueryParams {
    @IsEnum(PostSortBy, {message: 'not valide sort value'})
    sortBy: PostSortBy = PostSortBy.createdAt;
}
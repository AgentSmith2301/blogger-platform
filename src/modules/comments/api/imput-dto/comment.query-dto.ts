import {BaseQueryParams} from '../../../../core/dto/base.query-params.input-dto.js'
import { CommentSortBy } from './Comment.sort.by.js'
import { IsEnum } from 'class-validator';

export class CommentQueryParams extends BaseQueryParams {
    @IsEnum(CommentSortBy, {message: 'not valide sort value'})
    sortBy: CommentSortBy = CommentSortBy.createdAt;
}




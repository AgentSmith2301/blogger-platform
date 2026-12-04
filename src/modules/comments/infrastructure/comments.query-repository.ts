import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { type CommentModelType, Comment, CommentDocument } from '../domain/comments.entity.js';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { QueryFilter } from 'mongoose';
import { PaginatedViewDto } from '../../../core/dto/base.paginated.view-dto.js';
import { CommentViewDTO } from '../api/view-dto/comment.vew-dto.js';
import { CommentQueryParams } from '../api/imput-dto/comment.query-dto.js';

@Injectable()
export class CommentsQueryRepository {

    constructor(
        @InjectModel(Comment.name)
        private CommentModel: CommentModelType
    ) {}

    async commentById(id: string): Promise<CommentViewDTO> {
        if(!mongoose.Types.ObjectId.isValid(id)) throw new BadRequestException('not korekt id')
        const comment: CommentDocument | null = await this.CommentModel.findById(id);
        console.log(comment)
        if(!comment) {
            throw new NotFoundException('comment with this id not faund')
        }

        return CommentViewDTO.mapToView(comment)
        
    }

    async commentByPostId(postId: string, query: CommentQueryParams) {
        if(!mongoose.Types.ObjectId.isValid(postId)) throw new BadRequestException('not korekt id')
        let filter: QueryFilter<Comment> = {deletedAt: null}
        filter.postId = postId;
        const comments: CommentDocument [] | [] = await this.CommentModel
            .find(filter)
            .sort({[query.sortBy]: query.sortDirection})
            .skip(query.calculateSkip())
            .limit(query.pageSize)
        
        if(comments.length <= 0) {
            throw new NotFoundException('comments with this post id not faund')
        }

        const viewComment = comments.map((i)=> {
            return CommentViewDTO.mapToView(i)
        })

        const totalCount = await this.CommentModel.countDocuments(filter)
        return PaginatedViewDto.mapToView({
            items: viewComment,
            totalCount,
            page: query.pageNumber,
            size: query.pageSize,
        })
    }

}

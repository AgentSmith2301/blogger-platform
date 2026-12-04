import { Injectable } from '@nestjs/common';
import { CommentsQueryRepository } from '../infrastructure/comments.query-repository.js';
import { CommentQueryParams } from '../api/imput-dto/comment.query-dto.js';

@Injectable()
export class CommentsExportService {
    constructor(
        private CommentQueryRepo: CommentsQueryRepository
    ) {}

    async getCommentFromPostId(postId: string, query: CommentQueryParams) {
        return this.CommentQueryRepo.commentByPostId(postId, query)
    }
}

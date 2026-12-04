import { Injectable } from '@nestjs/common';
import { CommentsQueryRepository } from '../infrastructure/comments.query-repository.js';
// import { CreateCommentDto } from './dto/create-comment.dto';
// import { UpdateCommentDto } from './dto/update-comment.dto';

@Injectable()
export class CommentsService {
    
    constructor(
        private CommentQueryRepo: CommentsQueryRepository
    ) {}
    
    // create(createCommentDto: any) { // : CreateCommentDto
    //     return 'This action adds a new comment';
    // }

    // findAll() {
    //     return `This action returns all comments`;
    // }

    // findCommentsByPostId(postId: string) {
    //     return this.CommentQueryRepo.commentByPostId(postId)
    // }

    // update(id: number, updateCommentDto: any) { // : UpdateCommentDto
    //     return `This action updates a #${id} comment`;
    // }

    // remove(id: number) {
    //     return `This action removes a #${id} comment`;
    // }
}

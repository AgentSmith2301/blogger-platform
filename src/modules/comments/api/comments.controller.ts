import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
} from '@nestjs/common';
import { CommentsService } from '../application/comments.service.js';
import {CommentsQueryRepository} from '../infrastructure/comments.query-repository.js'
import { CommentViewDTO } from './view-dto/comment.vew-dto.js';
// import { CreateCommentDto } from './dto/create-comment.dto.js';
// import { UpdateCommentDto } from './dto/update-comment.dto.js';

@Controller('comments')
export class CommentsController {
    constructor(
        private readonly CommentsService: CommentsService,
        private readonly CommentsQueryRepository: CommentsQueryRepository
    ) {}

    // @Post()
    // create(@Body() createCommentDto: CreateCommentDto) {
    //     return this.commentsService.create(createCommentDto);
    // }

    // @Get()
    // findAll() {
    //     return this.commentsService.findAll();
    // }

    @Get(':id')
    findComment(@Param('id') id: string): Promise<CommentViewDTO> {
        return this.CommentsQueryRepository.commentById(id)
    }


    // @Patch(':id')
    // update(
    //     @Param('id') id: string,
    //     @Body() updateCommentDto: UpdateCommentDto,
    // ) {
    //     return this.commentsService.update(+id, updateCommentDto);
    // }

    // @Delete(':id')
    // remove(@Param('id') id: string) {
    //     return this.commentsService.remove(+id);
    // }
}

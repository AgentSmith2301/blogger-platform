import { Module } from '@nestjs/common';
import { CommentsService } from './application/comments.service.js';
import { CommentsController } from './api/comments.controller.js';
import {MongooseModule} from '@nestjs/mongoose'
import { CommentsSchema, Comment } from './domain/comments.entity.js';
import { CommentsRepository } from './infrastructure/comments.repository.js';
import { CommentsQueryRepository } from './infrastructure/comments.query-repository.js';
import { CommentsExportService } from './application/comments-export.service.service.js';

@Module({
    imports: [MongooseModule.forFeature([{name: Comment.name, schema: CommentsSchema}])],
    controllers: [CommentsController],
    providers: [CommentsService, CommentsRepository, CommentsQueryRepository, CommentsExportService],
    exports: [CommentsExportService]
})
export class CommentsModule {}

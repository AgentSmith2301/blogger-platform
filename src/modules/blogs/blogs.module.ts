import { Module } from '@nestjs/common';
import { BlogsController } from './api/blogs.controller.js';
import { BlogsService } from './application/blogs.service.js';
import { BlogsRepository } from './infrastructure/blogs.repository.js';
import { BlogDto } from './dto/blog.dto.js';
import { MongooseModule } from '@nestjs/mongoose';
import { BlogsSchema, Blog } from './domain/blogs.entity.js';
import { BlogQueryRepository } from './infrastructure/blog.query-repository.ts.js';
import { BlogExportQueryService } from './application/blog.export.query.service.js';
import { blogsExportQueryRepository } from './infrastructure/blogs.export.query-repository.js';



@Module({
    imports : [MongooseModule.forFeature([{name: Blog.name, schema: BlogsSchema}])],
    controllers: [BlogsController],
    providers: [BlogsService, BlogsRepository, BlogQueryRepository, BlogExportQueryService, blogsExportQueryRepository ],
    exports: [BlogExportQueryService]
})
export class BlogsModule {}






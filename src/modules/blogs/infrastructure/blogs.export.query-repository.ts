import { Injectable, NotFoundException } from '@nestjs/common';
import { Blog, type BlogModelType } from '../domain/blogs.entity.js';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class blogsExportQueryRepository {
    constructor(
        @InjectModel(Blog.name)
        private BlogModel: BlogModelType
    ) {}

    async getBlogNameFromId(id: string): Promise<string> {
        const blog = await this.BlogModel.findOne({_id:id});

        if(!blog) {
            throw new NotFoundException('blog with this id not faund')
        } 

        return blog.name
    }


}

import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Blog, type BlogModelType } from '../domain/blogs.entity.js';
import { InjectModel,  } from '@nestjs/mongoose';
import mongoose from 'mongoose'

@Injectable()
export class blogsExportQueryRepository {
    constructor(
        @InjectModel(Blog.name)
        private BlogModel: BlogModelType
    ) {}

    async getBlogNameFromId(id: string): Promise<string> {

        if(!mongoose.Types.ObjectId.isValid(id)) throw new BadRequestException('not korekt id')
        const blog = await this.BlogModel.findOne({_id:id});

        if(!blog) {
            throw new NotFoundException('blog with this id not faund')
        } 

        return blog.name
    }


}





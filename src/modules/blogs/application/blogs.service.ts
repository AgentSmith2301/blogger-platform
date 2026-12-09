import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import { BlogsRepository} from '../infrastructure/blogs.repository.js'
import { BlogDto } from '../dto/blog.dto.js';
import {Blog, BlogDocument, type BlogModelType} from '../domain/blogs.entity.js'
import {InjectModel} from '@nestjs/mongoose'

const inspectDependency = (value: unknown) => {
    if (value === undefined) return 'undefined';
    if (value === null) return 'null';

    const dependency = value as {
        constructor?: { name?: string };
        modelName?: string;
    };

    return {
        type: typeof value,
        constructor: dependency.constructor?.name,
        modelName: dependency.modelName,
    };
};

@Injectable()
export class BlogsService {

    constructor( 
        // private BlogRepo: BlogsRepository,
        // декоратор для внедрения модели блога в сервис которая зарегистрирована в модуле через MongooseModule.forFeature({name: Blog.name, schema: BlogsSchema})
        @InjectModel(Blog.name)
        private BlogModel: BlogModelType, // тип модели блога, для TS
        @Inject(BlogsRepository)
        private BlogRepo: BlogsRepository,

    ) {
        console.error('[DI CHECK] BlogsService', {
        BlogModel: inspectDependency(this.BlogModel),
        BlogRepo: inspectDependency(this.BlogRepo),
    });
    }

    async createBlog(dto: BlogDto): Promise<string> {
        const blog: BlogDocument = this.BlogModel.createInstance({
            name: dto.name,
            description: dto.description,
            websiteUrl: dto.websiteUrl,
        })

        await this.BlogRepo.save(blog)
        return blog._id.toString()
    }    

    async deleteBlog(id: string): Promise<void> {

        const blog = await this.BlogRepo.findByIdOrNotFound(id)
        blog.makeDeleted()

        await this.BlogRepo.save(blog)
    }

    async updateBlog(id: string, body: BlogDto): Promise<void> {
        const blog = await this.BlogRepo.findByIdOrNotFound(id)

        if(!blog) {
            throw new NotFoundException('blog with this id not faund')
        }

        const newBlogInfo: BlogDocument = blog.updateInfo({name: body.name, description: body.description, websiteUrl: body.websiteUrl})
        await this.BlogRepo.save(newBlogInfo)
    }


}





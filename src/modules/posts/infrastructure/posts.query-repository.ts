import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { Post, PostDocument, type PostModelType } from '../domain/posts.entity.js';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { QueryFilter } from 'mongoose';
import { PaginatedViewDto } from '../../../core/dto/base.paginated.view-dto.js';
import { PostQueryInfo } from '../api/imput-dto/post.input.query-dto.js';

@Injectable()
export class PostsQueryRepository {
    constructor(
        @InjectModel(Post.name)
        private PostModel: PostModelType,
    ) {}

    async getById(id: string): Promise<PostDocument | null> {
        if(!mongoose.Types.ObjectId.isValid(id)) throw new BadRequestException('not korekt id')
        return this.PostModel.findOne({_id:id, deletedAt: null});
    }

    async allPostsWithFilter(blogId: string | null, query: PostQueryInfo): Promise<[PostDocument [], number]> {
        let filter: QueryFilter<Post> = {};
        if(!blogId) filter = {deletedAt: null}

        if(blogId) {
            if(!mongoose.Types.ObjectId.isValid(blogId.toString())) throw new BadRequestException('not korekt id')
            filter = {deletedAt: null, blogId: blogId.toString()}
        } 

        const allPosts = await this.PostModel.aggregate([
            { $match: filter}, // что ищем 

            { $addFields: { // обновляем поле blogId в объект ObjectId для возможности джойна с блогами
                blogId: { $toObjectId: '$blogId' } // $blogId долженг иметь перед названием $ что бы обращаться к полю документа, а не к переменной
            }},

            { $lookup: { // джойн с блогами (подтягиваем имя блога по blogId)
                from: 'blogs', // название коллекции в монго (в монго название коллекции всегда во множественном числе)
                localField: 'blogId', // поле в коллекции постов по которому джойнимся
                foreignField: '_id', // поле в коллекции блогов по которому джойнимся
                as: 'blog', // название поля в котором будет храниться результат джойна (массив с объектами блогов)
                pipeline: [{$project: {name: 1, _id: 0}}] // оставляем только поле name в объекте блога, _id не нужен
            }},

            { $unwind: '$blog' }, // разворачиваем массив blog в объект (так как джойн может вернуть массив, но нам нужен только один объект блога)

            {$addFields: { // добавляем поле blogName в объект поста
                blogName: '$blog.name' // берем имя блога из объекта blog и добавляем его в объект поста
            }},

            { $project: { // оставляем только нужные поля в объекте поста
                blog: 0 // удаляем поле blog из объекта поста
            }},

            { $sort: {[query.sortBy]: query.sortDirection === 'asc' ? 1 : -1}},
            { $skip: query.calculateSkip()},
            { $limit: query.pageSize}
        ])

        console.log('allPosts ==> ', allPosts)

        const count: number = await this.PostModel.countDocuments(filter)
        let result: [PostDocument [] , number] = [allPosts, count]
        return result
    }

}

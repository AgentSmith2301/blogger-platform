import {SchemaFactory, Prop, Schema} from '@nestjs/mongoose'
import {HydratedDocument, Model} from 'mongoose'
import { PostsDomainDto } from './dto/create-posts.domain.dto.js';
import { PostAlreadyDeletedError } from './errors/post-alredy-deleted.errors.js';

@Schema({ timestamps: true })
export class Post {
    
    @Prop({type: String, required: true})
    title: string;
    
    @Prop({type: String, required: true})
    shortDescription: string;
    
    @Prop({type: String, required: true})
    content: string;
    
    @Prop({type: String, required: true})
    blogId: string;

    createdAt: Date; // декоратор не нужен так как при создании документа nest сам создает это свойство и свойство updateAt
    updatedAt: Date; // здесь мы прописали просто так для TS (можем и не писать)

    @Prop({type: Date, nullable: true})
    deletedAt: Date | null;

    static createInstance(dto: PostsDomainDto): PostDocument {
        const  post = new this();
        post.title = dto.title;
        post.shortDescription = dto.shortDescription;
        post.content = dto.content;
        post.blogId = dto.blogId;
        post.deletedAt = null;

        return post as PostDocument;
    }

    makeDeleted() {
        if(this.deletedAt !== null) {
            throw new PostAlreadyDeletedError();
        }

        this.deletedAt = new Date();
    }

}

export const PostsSchema = SchemaFactory.createForClass(Post);
PostsSchema.loadClass(Post);

export type PostDocument = HydratedDocument<Post>;
export type PostModelType = Model<PostDocument> & typeof Post;

// временное решение так как в PostViewDto мы добавляем поле blogName , а в PostDocument его нет , поэтому создаем интерфейс который расширяет PostDocument и добавляет поле blogName
export  interface PostWithBlogName extends PostDocument {
    blogName: string;
}

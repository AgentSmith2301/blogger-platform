import {SchemaFactory, Prop, Schema} from '@nestjs/mongoose'
import type {HydratedDocument, Model} from 'mongoose'
import { BlogDomainDto } from './dto/create-blog.domain.dto.js';
import { BlogAlreadyDeletedError } from './errors/blog-already-deleted.errors.js';

@Schema({ timestamps: true }) 
export class Blog {

    @Prop({ type: String, required: true })
    name: string;

    @Prop({ type: String, required : true })
    description: string;

    @Prop({ type: String, required: true })
    websiteUrl: string;

    createdAt: Date; // в базе дата , но по сети передастся строка 
    
    @Prop({ type: Boolean })
    isMembership: boolean;  // True, если у пользователя еще не истек срок подписки на блог.

    @Prop({ type: Date, nullable: true }) // говорим что это поле будет храниться в MongoDB как дата и оно может быть null
    deletedAt: Date | null;

    // метод должен быть статическим что бы мы могли создать сущность в нутри метода через new this()
    // если будет обычный метод , он работает уже с экземпляром класса 
    // называется фабричным методом (Factory Method) 
    static createInstance(dto: BlogDomainDto): BlogDocument {
        const blog = new this();

        blog.name = dto.name;
        blog.description = dto.description;
        blog.websiteUrl = dto.websiteUrl;
        blog.isMembership = false; // true
        blog.deletedAt = null;

        return blog as BlogDocument;

    }

    makeDeleted() {
        if (this.deletedAt !== null) {
            throw new BlogAlreadyDeletedError(); // если blog уже удален, то выбрасываем ошибку
        }

        this.deletedAt = new Date();
    }

    updateInfo(dto: BlogDomainDto) { 
        const blog: Blog = this;
        blog.name = dto.name;
        blog.description = dto.description;
        blog.websiteUrl = dto.websiteUrl;

        return blog as BlogDocument; // возвращаем обновленный экземпляр сущности
    }

}

export const BlogsSchema = SchemaFactory.createForClass(Blog)

BlogsSchema.loadClass(Blog)

export type BlogDocument = HydratedDocument<Blog>;
export type BlogModelType = Model<BlogDocument> & typeof Blog;








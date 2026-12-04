import {Schema, Prop, SchemaFactory} from '@nestjs/mongoose'
import { HydratedDocument, Model } from 'mongoose';

@Schema({timestamps: true})
export class Comment {
    @Prop({type: String})
    postId: string;

    @Prop({type: String, required : true})
    content: string;

    @Prop({
        type: {
            userId: {type: String, required: true},
            userLogin: {type: String, required: true}
        }, 
        required: true,
        _id: false
    })
    commentatorInfo: {
        userId: string;
        userLogin: string;
    }

    @Prop({type: Number, required: true, default: 0})
    likesCount: number;

    @Prop({type: Number, required: true, default: 0})
    dislikesCount: number;

    createdAt: Date;
    updatedAt: Date;

    @Prop({type: Date, nullable: true})
    deletedAt: Date | null;

    makeDeleted() {
        if(this.deletedAt !== null) {
            // TODO создать ошибку и не забудь ее потом в контроллере отлавить 
            // throw new CommentAlreadyDeletedError(); 
        }

        this.deletedAt = new Date();
    }

}

export const CommentsSchema = SchemaFactory.createForClass(Comment);
CommentsSchema.loadClass(Comment)

export type CommentDocument = HydratedDocument<Comment>;
export type CommentModelType = Model<CommentDocument> & typeof Comment;


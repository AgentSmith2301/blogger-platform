import { CommentDocument } from "../../domain/comments.entity.js";

export class CommentViewDTO {
    id: string;
    content: string;
    commentatorInfo: {
        userId: string;
        userLogin: string;
    }
    createdAt: Date;
    likesInfo: {
        likesCount: number;
        dislikeCount: number;
        myStatus: string;
    }

    

    static mapToView(document: CommentDocument): CommentViewDTO {
        const dto = new CommentViewDTO();

        dto.id = document._id.toString();
        dto.content = document.content;
        dto.commentatorInfo = {userId: '', userLogin: ''}
        dto.commentatorInfo.userId = document.commentatorInfo.userId;
        dto.commentatorInfo.userLogin = document.commentatorInfo.userLogin;
        dto.createdAt = document.createdAt;
        dto.likesInfo = {
            likesCount: document.likesCount, 
            dislikeCount: document.dislikesCount, 
            myStatus: 'None' // TODO заглушка , после того как появятся лайки нужно изменить 
        };

        return dto
    }
    
    
}


import { PostDocument } from '../../domain/posts.entity.js';

export class PostViewDto {
    id: string;
    title: string;
    shortDescription: string;
    content: string;
    blogId: string;
    blogName: string;
    createdAt: Date | null;
    extendedLikesInfo: LikesInfo

    static mapToView(
        post: PostDocument,
        blogName: string,
        // TODO likesInfo (включи как появятся лайки)
    ): PostViewDto {
        const dto = new PostViewDto();

        dto.id =  post._id.toString();
        dto.title = post.title;
        dto.shortDescription = post.shortDescription;
        dto.content = post.content;
        dto.blogId = post.blogId;
        dto.blogName = blogName
        dto.createdAt = post.createdAt
        dto.extendedLikesInfo = { 
            likesCount: 0,
            dislikesCount: 0,
            myStatus: MyLikeStatus.NONE ,
            newestLikes: [
                {
                    addedAt: "2026-11-23T20:51:50.839Z",
                    userId: '123456789',
                    login: 'User'
                }
            ]
        }

        return dto
    }

}



interface LikesInfo {
    likesCount: number;
    dislikesCount: number;
    myStatus: MyLikeStatus;
    newestLikes: LastLikeInfo [] ;
}

enum MyLikeStatus {
    NONE = 'None',
    LIKE = 'like',
    DISLIKE = 'dislike'
}

interface LastLikeInfo {
    addedAt: string;
    userId: string;
    login: string;
}

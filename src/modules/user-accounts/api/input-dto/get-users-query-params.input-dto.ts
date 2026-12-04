import { BaseQueryParams } from "../../../../core/dto/base.query-params.input-dto.js";
import { UsersSortBy } from "./users-sort-by.js";
//dto для запроса списка юзеров с пагинацией, сортировкой, фильтрами
export class GetUsersQueryParams extends BaseQueryParams {
    sortBy = UsersSortBy.CreatedAt;
    searchLoginTerm: string | null = null;
    searchEmailTerm: string | null = null;
}


import request from "@/utils/request.ts";


export const getArticleCategoryService = () => {

    return request.get('/category')
}

export const addArticleCategoryService = (data: any) => {

    return request.post('/category', data)
}


export const updateArticleCategoryService = (data: any) => {

    return request.put('/category', data)
}

export const deleteArticleCategoryService = (id: any) => {

    return request.delete(`/category?id=${id}`)
}


//获取文章列表
interface GetArticleListParams {
    pageNum: number,
    pageSize: number,
    categoryId?: number,
    state?: string
}
export const getArticleListService = (query: GetArticleListParams) => {
    return request.get('/article', {params: query} as any)
}

//添加文章
interface AddArticleParams {
    title: string,
    content: string,
    categoryId: number,
    state: string
}
export const addArticleService = (data: AddArticleParams) => {
    return request.post('/article', data)
}

export const updateArticleService = (data: any) => {
    return request.put('/article', data)
}
export const deleteArticleService = (id: any) => {
    return request.delete(`/article?id=${id}`)
}

export const getArticleDetailService = (id: any) => {
    return request.get(`/article?id=${id}`)
}
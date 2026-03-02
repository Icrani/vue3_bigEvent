import {createRouter, createWebHistory} from 'vue-router'

import LoginVue from '@/views/Login.vue';
import LayoutVue from "@/views/Layout.vue";
import ArticleManage from "@/views/article/ArticleManage.vue";
import ArticleCategory from "@/views/article/ArticleCategory.vue";
import UserAvatar from "@/views/user/UserAvatar.vue";
import UserInfo from "@/views/user/UserInfo.vue";
import UserResetPassword from "@/views/user/UserResetPassword.vue";



const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/login',
            name: 'LoginVue',
            // route level code-splitting
            // this generates a separate chunk (About.[hash].js) for this route
            // which is lazy-loaded when the route is visited.
            component: () => import('@/views/Login.vue'),
        },
        {
            path: '/',
            name: 'LayoutVue',
            component: LayoutVue,
            redirect: '/article/manage',
            children: [
                {
                    path: '/article/category',
                    name: 'ArticleCategory',
                    component: ArticleCategory,
                    meta: {title: '文章分类'},
                },
                {
                    path: '/article/manage',
                    name: 'ArticleManage',
                    component: ArticleManage,
                    meta: {title: '文章管理'},
                },
                {
                    path: '/user/avatar',
                    name: 'UserAvatar',
                    component: UserAvatar,
                    meta: {title: '用户头像'},
                },
                {
                    path: '/user/info',
                    name: 'UserInfo',
                    component: UserInfo,
                    meta: {title: '用户信息'},
                },
                {
                    path: '/user/password',
                    name: 'UserResetPassword',
                    component: UserResetPassword,
                    meta: {title: '重置密码'},
                },
            ]
        },
    ],
})

export default router

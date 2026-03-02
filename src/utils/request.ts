//定制请求的实例

//导入axios  npm install axios
import axios from 'axios';
import {useTokenStore} from "@/stores/token.ts";
import {ElMessage} from "element-plus";
import router from "@/router";
//定义一个变量,记录公共的前缀  ,  baseURL
// const baseURL = 'http://localhost:8080';
const baseURL = '/api'
const instance = axios.create({baseURL})


//添加响应拦截器
instance.interceptors.response.use(
    result => {


        if (result.data.code === 0) {
            return result.data;
        }
        ElMessage.error(result.data.message);
        return Promise.reject(result.data);
    },
    err => {
        ElMessage.error(err.message)
        router.push('/login').then(r => ElMessage.primary('已跳转到登录页面'))
        return Promise.reject(err);//异步的状态转化成失败的状态
    }
)

instance.interceptors.request.use(config => {

    const tokenStore = useTokenStore()

    if (tokenStore.token) {
        config.headers.Authorization = tokenStore.getToken;
    }

    return config;

}, err => {
    return Promise.reject(err);
})

export default instance;
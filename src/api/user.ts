import request from '@/utils/request.ts'
import {ref} from "vue";

export const registerService = (data: any) => {

    const formData = new URLSearchParams();

    for (let key in data)
        formData.append(key, data[key]);


    return request.post('/user/register', formData)
}

export const loginService = (data: any) => {

    const formData = new URLSearchParams();

    for (let key in data)
        formData.append(key, data[key]);


    return request.post('/user/login', formData)
}

export const getUserInfoService = () => {
    return request.get('/user/userInfo')
}


export const updateUserInfoService = (data: any) => {

    const formData ={
        id: data.id,
        nickname: data.nickname,
        username: data.username,
        email: data.email,
    }

    console.log("formData", formData)
    return request.put('/user/update', formData)
}

export const resetPasswordService = (data: any) => {
    const formData ={
        old_pwd:data.oldPassword,
        new_pwd:data.newPassword,
        re_pwd:data.confirmPassword
    }

    return request.patch('/user/updatePwd', formData)
}

// 在 src/api/user.ts 中添加以下代码
export const updateAvatarService = (avatarUrl: any) => {
/*    // 使用 URLSearchParams 构造表单数据
    const params = new URLSearchParams();
    params.append('avatarUrl', avatarUrl);


    console.log("params", params)*/
    const formData = new URLSearchParams();

    for (let key in avatarUrl)
        formData.append(key, avatarUrl[key]);

    return request.patch('/user/updateAvatar', formData);
}

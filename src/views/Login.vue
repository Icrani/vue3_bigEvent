<script setup lang="ts">
import {User, Lock} from '@element-plus/icons-vue'
import {ref} from 'vue'
//控制注册与登录表单显示， 默认显示注册
const isRegister = ref(false)

const registerData = ref({
  username: '',
  password: '',
  rePassword: ''
})

const rePasswordValidate = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请输入密码'))
  } else if (value !== registerData.value.password) {
    callback(new Error("2次密码不一致!"))
  } else {
    callback()
  }
}


const rules = ref({
  username: [
    {required: true, message: '请输入用户名', trigger: 'blur'},
    {min: 5, max: 16, message: '长度在 5 到 16 个字符', trigger: 'blur'}
  ],
  password: [
    {required: true, message: '请输入密码', trigger: 'blur'},
    {min: 5, max: 16, message: '长度在 5 到 16 个字符', trigger: 'blur'}
  ],
  rePassword: [{validator: rePasswordValidate, trigger: 'blur'}],
})


import {registerService} from "@/api/user";
import {ElMessage} from "element-plus";


const register = async () => {
  const result = await registerService(registerData.value)

  ElMessage.success("注册成功")
  clearForm()
  isRegister.value = false


}

import {useTokenStore} from "@/stores/token.ts";
import {loginService} from "@/api/user";
import {useRouter} from "vue-router";


const router = useRouter()

const login = async () => {
  const result = await loginService(registerData.value)

  ElMessage.success("登录成功")

  useTokenStore().setToken(result.data)

  // 跳转到首页
  await router.push('/')


}

const clearForm = () => {
  registerData.value = {
    username: '',
    password: '',
    rePassword: ''
  }
}

const toRegister = () => {
  isRegister.value = true
  clearForm()
}
const toLogin = () => {
  isRegister.value = false
  clearForm()
}

</script>

<template>
  <el-row class="login-page">
    <el-col :span="12" class="bg"></el-col>
    <el-col :span="6" :offset="3" class="form">
      <!-- 注册表单 -->
      <el-form ref="form" size="large" :rules="rules" autocomplete="off" v-if="isRegister" :model="registerData">
        <el-form-item>
          <h1>注册</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input :prefix-icon="User" v-model="registerData.username" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input :prefix-icon="Lock" v-model="registerData.password" type="password"
                    placeholder="请输入密码"></el-input>
        </el-form-item>
        <el-form-item prop="rePassword">
          <el-input :prefix-icon="Lock" v-model="registerData.rePassword" type="password"
                    placeholder="请输入再次密码"></el-input>
        </el-form-item>
        <!-- 注册按钮 -->
        <el-form-item>
          <el-button class="button" type="primary" auto-insert-space @click="register">
            注册
          </el-button>
        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" underline="never" @click="toLogin">
            ← 返回
          </el-link>
        </el-form-item>
      </el-form>
      <!-- 登录表单 -->
      <el-form ref="form" size="large" autocomplete="off" :rules="rules" v-else :model="registerData">
        <el-form-item>
          <h1>登录</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input :prefix-icon="User" v-model="registerData.username"
                    placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input name="password" :prefix-icon="Lock" v-model="registerData.password" type="password"
                    placeholder="请输入密码"></el-input>
        </el-form-item>
        <el-form-item class="flex">
          <div class="flex">
            <el-checkbox>记住我</el-checkbox>
            <el-link type="primary" underline="always">忘记密码？</el-link>
          </div>
        </el-form-item>
        <!-- 登录按钮 -->
        <el-form-item>
          <el-button class="button" type="primary" auto-insert-space @click="login">登录</el-button>
        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" underline="always" @click="toRegister">
            注册 →
          </el-link>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</template>

<style lang="scss" scoped>
/* 样式 */
.login-page {
  height: 100vh;
  background-color: #fff;

  .bg {
    background: url('@/assets/logo2.png') no-repeat 60% center / 240px auto,
    url('@/assets/login_bg.jpg') no-repeat center / cover;
    border-radius: 0 20px 20px 0;
  }

  .form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    user-select: none;

    .title {
      margin: 0 auto;
    }

    .button {
      width: 100%;
    }

    .flex {
      width: 100%;
      display: flex;
      justify-content: space-between;
    }
  }
}
</style>
<script setup lang="ts">

import {ref} from "vue";

const passwordFormat = ref({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

import {resetPasswordService} from "@/api/user.ts";
import {ElMessage} from "element-plus";
import router from "@/router";

const submit = async () => {
  // TODO: 提交修改
  await resetPasswordService(passwordFormat.value)
  ElMessage.success('修改成功')

  //清除token并且返回登录界面
  localStorage.removeItem('token')
  setTimeout(() => {
    router.replace('/login')
  }, 500)


}

</script>
<template>
  <el-card class="page-container">
    <template #header>
      <div class="header">
        <span>重置密码</span>
      </div>
    </template>
    <el-row>
      <el-col :span="12">
        <el-form :model="passwordFormat" label-width="100px" size="large">
          <el-form-item label="旧密码">
            <el-input type="password" v-model="passwordFormat.oldPassword"></el-input>
          </el-form-item>
          <el-form-item label="新密码" prop="nickname">
            <el-input type="password" v-model="passwordFormat.newPassword"></el-input>
          </el-form-item>
          <el-form-item label="确认密码" prop="email">
            <el-input type="password" v-model="passwordFormat.confirmPassword"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button @click="submit" type="primary">提交修改</el-button>
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </el-card>
</template>
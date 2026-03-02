<script setup lang="ts">
import {
  Management,
  Promotion,
  UserFilled,
  User,
  Crop,
  EditPen,
  SwitchButton,
  CaretBottom
} from '@element-plus/icons-vue'
// import avatar from '@/assets/default.png'
import router from "@/router";
import {useTokenStore} from "@/stores/token.ts";
import {ref} from "vue";
import {getUserInfoService} from "@/api/user.ts";

const avatar = ref('')


const toLink = (title: string) => {
  if (title === '基本资料') {
    router.push('/user/info')
  } else if (title === '更换头像') {
    router.push('/user/avatar')
  } else if (title === '重置密码') {
    router.push('/user/password')
  } else if (title === '退出登录') {
    //清除 token
    useTokenStore().clearToken()
    //不可回退
    router.replace('/login')
  }
}

/*
猫猫头像
https://q6.itc.cn/q_70/images03/20250306/355fba6a5cb049f5b98c2ed9f03cc5e1.jpeg
*/
/*
Element Plus 默认头像
'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'
https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png
*/


    const getUserInfo = async () => {
      let res = await getUserInfoService()
      avatar.value = res.data.userPic || 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'
      // avatar.value = res.data.userPic || new URL('@/assets/avatar.jpg', import.meta.url).href
    }
getUserInfo()

</script>

<template>
  <el-container class="layout-container">
    <!-- 左侧菜单 -->
    <el-aside width="200px">
      <div class="el-aside__logo"></div>
      <el-menu
          active-text-color="#ffd04b"
          background-color="#232323"
          text-color="#fff"
          router>
        <el-menu-item index="/article/category">
          <el-icon>
            <Management/>
          </el-icon>
          <span>文章分类</span>
        </el-menu-item>
        <el-menu-item index="/article/manage">
          <el-icon>
            <Promotion/>
          </el-icon>
          <span>文章管理</span>
        </el-menu-item>
        <el-sub-menu index="1">
          <template #title>
            <el-icon>
              <UserFilled/>
            </el-icon>
            <span>个人中心</span>
          </template>
          <el-menu-item index="/user/info">
            <el-icon>
              <User/>
            </el-icon>
            <span>基本资料</span>
          </el-menu-item>
          <el-menu-item index="/user/avatar">
            <el-icon>
              <Crop/>
            </el-icon>
            <span>更换头像</span>
          </el-menu-item>
          <el-menu-item index="/user/password">
            <el-icon>
              <EditPen/>
            </el-icon>
            <span>重置密码</span>
          </el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>
    <!-- 右侧主区域 -->
    <el-container>
      <!-- 头部区域 -->
      <el-header>
        <div>程序员：<strong>yys</strong></div>
        <el-dropdown placement="bottom-end">
                    <span class="el-dropdown__box">
                        <el-avatar :src="avatar"/>
                        <el-icon>
                            <CaretBottom/>
                        </el-icon>
                    </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile" @click="toLink('基本资料')" :icon="User">基本资料</el-dropdown-item>
              <el-dropdown-item command="avatar" @click="toLink('更换头像')" :icon="Crop">更换头像</el-dropdown-item>
              <el-dropdown-item command="password" @click="toLink('重置密码')" :icon="EditPen">重置密码</el-dropdown-item>
              <el-dropdown-item command="logout" @click="toLink('退出登录')" :icon="SwitchButton">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-header>
      <!-- 中间区域 -->
      <el-main style="overflow: hidden">
        <!--        <div style="width: 1290px; height: 570px;border: 1px solid red;">
                  内容展示区
                </div>-->
        <router-view></router-view>
      </el-main>
      <!-- 底部区域 -->
      <el-footer>大事件 ©2023 Created by 黑马程序员</el-footer>
    </el-container>
  </el-container>
</template>

<style lang="scss" scoped>
.layout-container {
  height: 100vh;

  .el-aside {
    background-color: #232323;

    &__logo {
      height: 120px;
      background: url('@/assets/logo.png') no-repeat center / 120px auto;
    }

    .el-menu {
      border-right: none;
    }
  }

  .el-header {
    background-color: #fff;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .el-dropdown__box {
      display: flex;
      align-items: center;

      .el-icon {
        color: #999;
        margin-left: 10px;
      }

      &:active,
      &:focus {
        outline: none;
      }
    }
  }

  .el-footer {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    color: #666;
  }
}
</style>
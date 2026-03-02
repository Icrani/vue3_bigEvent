<script setup lang="ts">
import {ref} from 'vue'
import {Plus} from '@element-plus/icons-vue'
import {ElMessage} from 'element-plus'
import {getUserInfoService, updateAvatarService, updateUserInfoService} from '@/api/user.ts'
import {useRouter} from 'vue-router'

const router = useRouter()

// 当前头像（从用户信息获取）
const currentAvatar = ref('')
// 临时头像（预览用）
const tempAvatar = ref('')
// 上传文件对象
const avatarFile = ref<File | null>(null)
// 加载状态
const loading = ref(false)

// const argumentData = ref({
//     avatarUrl: 'https://q6.itc.cn/q_70/images03/20250306/355fba6a5cb049f5b98c2ed9f03cc5e1.jpeg'
// })

const argumentData = ref({
  avatarUrl: 'https://www.itheima.com/ly.png'
})

// 获取当前用户信息
const getUserInfo = async () => {
  try {
    const res = await getUserInfoService()
    currentAvatar.value = res.data.userPic || new URL('@/assets/avatar.jpg', import.meta.url).href
  } catch (error) {
    console.error('获取用户信息失败:', error)
    ElMessage.error('获取用户信息失败')
  }
}

// 文件选择处理
const handleAvatarChange = (file: any) => {
  avatarFile.value = file.raw
  // 创建临时预览URL
  tempAvatar.value = URL.createObjectURL(file.raw)
}

// 上传前检查
const beforeAvatarUpload = (file: File) => {
  const isImage = file.type.startsWith('image/')
  const isLt2M = file.size / 1024 / 1024 < 2

  if (!isImage) {
    ElMessage.error('只能上传图片文件!')
    return false
  }
  if (!isLt2M) {
    ElMessage.error('图片大小不能超过 2MB!')
    return false
  }
  return true
}

// 更新头像
const updateAvatar = async () => {
  if (!avatarFile.value) {
    ElMessage.warning('请先选择头像文件')
    return
  }

  loading.value = true
  try {
    // 创建 FormData 对象
    const formData = new FormData()
    formData.append('avatar', avatarFile.value)

    // 这里需要根据你的后端API调整
    // 假设有一个专门的更新头像接口
    // await updateAvatarService(formData)
    await updateAvatarService(argumentData.value)
    // 或者使用现有的用户更新接口
    // await updateUserInfoService({ avatar: avatarFile.value })

    ElMessage.success('头像更新成功!')
    // 更新当前头像显示
    currentAvatar.value = tempAvatar.value
    // 清空临时数据
    tempAvatar.value = ''
    avatarFile.value = null

    // 可以考虑跳转回个人中心或其他页面

  } catch (error) {
    console.error('头像更新失败:', error)
    ElMessage.error('头像更新失败，请重试')
  } finally {
    loading.value = false
    //刷新整个页面
    router.go(0)
  }
}

// 取消更改
const cancelChange = () => {
  tempAvatar.value = ''
  avatarFile.value = null
  ElMessage.info('已取消头像更换')
}

// 初始化获取用户信息
getUserInfo()
</script>
<template>
  <el-card class="page-container">
    <template #header>
      <div class="header">
        <span>更换头像</span>
      </div>
    </template>
    <el-row>
      <el-col :span="12" :offset="6">
        <div class="avatar-container">
          <!-- 当前头像预览 -->
          <div class="current-avatar">
            <el-avatar :size="120" :src="currentAvatar"/>
            <p class="avatar-label">当前头像</p>
          </div>

          <!-- 上传区域 -->
          <div class="upload-section">
            <el-upload
                class="avatar-uploader"
                :auto-upload="false"
                :show-file-list="false"
                :on-change="handleAvatarChange"
                :before-upload="beforeAvatarUpload"
                accept="image/*"
            >
              <img v-if="tempAvatar" :src="tempAvatar" class="avatar-preview"/>
              <el-icon v-else class="avatar-uploader-icon">
                <Plus/>
              </el-icon>
            </el-upload>
            <p class="upload-tip">点击上传新头像</p>
            <p class="file-tip">支持 JPG、PNG 格式，大小不超过 2MB</p>
          </div>

          <!-- 操作按钮 -->
          <div class="action-buttons">
            <el-button
                type="primary"
                @click="updateAvatar"
                :disabled="!tempAvatar"
                :loading="loading"
            >
              {{ loading ? '上传中...' : '更新头像' }}
            </el-button>
            <el-button @click="cancelChange">取消</el-button>
          </div>
        </div>
      </el-col>
    </el-row>
  </el-card>
</template>


<style lang="scss" scoped>
.page-container {
  min-height: 100%;

  .header {
    font-size: 18px;
    font-weight: bold;
  }
}

.avatar-container {
  text-align: center;
  padding: 30px 0;

  .current-avatar {
    margin-bottom: 30px;

    .avatar-label {
      margin-top: 10px;
      color: #666;
      font-size: 14px;
    }
  }

  .upload-section {
    margin-bottom: 30px;

    .avatar-uploader {
      :deep(.el-upload) {
        border: 1px dashed #d9d9d9;
        border-radius: 6px;
        cursor: pointer;
        position: relative;
        overflow: hidden;
        transition: var(--el-transition-duration-fast);
        width: 120px;
        height: 120px;
        margin: 0 auto;

        &:hover {
          border-color: var(--el-color-primary);
        }
      }

      .avatar-preview {
        width: 120px;
        height: 120px;
        display: block;
        object-fit: cover;
      }

      .avatar-uploader-icon {
        font-size: 28px;
        color: #8c939d;
        width: 120px;
        height: 120px;
        text-align: center;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }

    .upload-tip {
      margin: 10px 0 5px;
      color: #666;
      font-size: 14px;
    }

    .file-tip {
      color: #999;
      font-size: 12px;
      margin: 0;
    }
  }

  .action-buttons {
    .el-button {
      margin: 0 10px;
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .avatar-container {
    padding: 20px 0;

    .current-avatar,
    .upload-section {
      margin-bottom: 20px;
    }
  }
}
</style>

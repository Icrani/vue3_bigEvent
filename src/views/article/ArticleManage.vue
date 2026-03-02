<script setup lang="ts">
import {
  Edit,
  Delete
} from '@element-plus/icons-vue'

import {onMounted, ref} from 'vue'
import {Plus} from '@element-plus/icons-vue'

//文章分类数据模型
interface Category {
  id: number;
  categoryName: string;
  createTime: string;
  updateTime: string;
  createUser: number
}

//文章列表数据模型
interface Article {
  id: number;
  categoryId: number;
  content: string;
  coverImg: string;
  createTime: string;
  createUser: number;
  state: string;
  title: string;
  updateTime: string;
  categoryName?: string;
}

//控制抽屉是否显示
const visibleDrawer = ref(false)
const addFlag = ref(false)
const editFlag = ref(false)

const dialogVisible = ref(false)


//添加表单数据模型
const articleModel = ref({
  id: 0,
  title: '',
  content: '',
  coverImg: 'https://q1.itc.cn/q_70/images03/20250129/4d820c22829549d9a2008243b262458f.jpeg',
  state: '',
  categoryId: 0,
})

const categorys = ref<Category[]>([])

//用户搜索时选中的分类id
const categoryId = ref(null)

//用户搜索时选中的发布状态
const state = ref('')
const drawerTitle = ref('')


const articles = ref<Article[]>([])

//分页条数据模型
const pageNum = ref(1)//当前页
const total = ref(60)//总条数
const pageSize = ref(5)//每页条数


//当每页条数发生了变化，调用此函数
// const onSizeChange = (size: number) => {
//   pageSize.value = size
// }

import {
  getArticleListService,
  getArticleCategoryService,
  addArticleService,
  updateArticleCategoryService,
  deleteArticleCategoryService,
  addArticleCategoryService,
  updateArticleService,
  deleteArticleService
} from "@/api/article.ts";
import {ElMessage} from "element-plus";

const getCategorys = async () => {
  const res = await getArticleCategoryService()
  categorys.value = res.data
}
getCategorys()


const getArticles = async () => {
  const params = {
    pageNum: pageNum.value,
    pageSize: pageSize.value,
    categoryId: categoryId.value ? categoryId.value : undefined,
    state: state.value ? state.value : undefined
  }

  const {data: {items, total: totalNum}} = await getArticleListService(params as any)
  articles.value = items.map((item: any) => ({
    ...item,
    categoryName: categorys.value.find(c => c.id === item.categoryId)?.categoryName || '未知分类'
  }));
  total.value = totalNum


}


//当前页码发生变化，调用此函数
const onCurrentChange = (num: number) => {
  pageNum.value = num
  getArticles()
}


onMounted(() => {
  getArticles()
})

const reSet = () => {
  categoryId.value = null
  state.value = ''
  pageNum.value = 1
  getArticles()
}
const searchArticles = () => {
  getArticles()
}

const clearArticlesModel = () => {
  articleModel.value = {
    id: 0,
    title: '',
    content: '',
    coverImg: 'https://q1.itc.cn/q_70/images03/20250129/4d820c22829549d9a2008243b262458f.jpeg',
    state: '',
    categoryId: 0,
  }
}

const openDrawer = () => {
  clearArticlesModel()

  editFlag.value = false;
  drawerTitle.value = '添加文章'
  visibleDrawer.value = true;
  addFlag.value = true;
}

const ArticleId = ref(0)

const editArticle = async (row: Article) => {
  addFlag.value = false
  drawerTitle.value = '编辑文章'
  articleModel.value = row
  visibleDrawer.value = true
  editFlag.value = true
  // await updateArticleService(articleModel.value)
  // ElMessage.success('编辑成功')
}

const changeArticle = async () => {
  await updateArticleService(articleModel.value)
  ElMessage.success('编辑成功')
  visibleDrawer.value = false

}
const deleteArticle = async (row: Article) => {
  dialogVisible.value = true
  ArticleId.value = row.id
}

const deleteArticleButton = async () => {
  await deleteArticleService(ArticleId.value)
  ElMessage.success('删除成功')
  dialogVisible.value = false
  articles.value = []
  await getArticles()
}

const addArticle = async (num: number) => {
  if (num === 1) {
    articleModel.value.state = '已发布'
  } else {
    articleModel.value.state = '草稿'
  }
  await addArticleService(articleModel.value as any)
  visibleDrawer.value = false
  addFlag.value = false
  ElMessage.success('添加成功')
  articles.value = []
  await getArticles()
}

const drawerClose = () => {
  getArticles()
}

</script>
<template>
  <el-card class="page-container">
    <template #header>
      <div class="header">
        <span>文章管理</span>
        <div class="extra">
          <el-button type="primary" @click="openDrawer">添加文章
          </el-button>
        </div>
      </div>
    </template>
    <!-- 搜索表单 -->
    <el-form inline>
      <el-form-item label="文章分类：">
        <el-select style="width: 160px" placeholder="请选择" v-model="categoryId">
          <el-option
              v-for="c in categorys"
              :key="c.id"
              :label="c.categoryName"
              :value="c.id">
          </el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="发布状态：">
        <el-select style="width: 160px" placeholder="请选择" v-model="state">
          <el-option label="已发布" value="已发布"></el-option>
          <el-option label="草稿" value="草稿"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="searchArticles">搜索</el-button>
        <el-button @click="reSet">重置</el-button>
      </el-form-item>
    </el-form>
    <!-- 文章列表 -->
    <el-table :data="articles" style="width: 100%">
      <el-table-column label="文章标题" prop="title"></el-table-column>
      <el-table-column label="分类" prop="categoryName"></el-table-column>
      <el-table-column label="发表时间" prop="createTime"></el-table-column>
      <el-table-column label="状态" prop="state"></el-table-column>
      <el-table-column label="操作" width="100">
        <template #default="{ row }">
          <el-button @click="editArticle(row)" :icon="Edit" circle plain type="primary"></el-button>
          <el-button @click="deleteArticle(row)" :icon="Delete" circle plain type="danger"></el-button>
        </template>
      </el-table-column>
      <template #empty>
        <el-empty description="没有数据"/>
      </template>
    </el-table>
    <!-- 分页条 -->
    <el-pagination
        background
        layout="prev, pager, next,total"
        :total="total"
        :current-page="pageNum"
        :page-size="pageSize"
        @current-change="onCurrentChange"
        style="margin-top: 10px; justify-content: flex-end;"
    ></el-pagination>
  </el-card>

  <!-- 抽屉 -->
  <el-drawer v-model="visibleDrawer" :title="drawerTitle" direction="rtl" size="50%" @close="drawerClose">
    <!-- 添加文章表单 -->
    <el-form :model="articleModel" label-width="100px">
      <el-form-item label="文章标题">
        <el-input v-model="articleModel.title" placeholder="请输入标题"></el-input>
      </el-form-item>
      <el-form-item label="文章分类">
        <el-select placeholder="请选择" v-model="articleModel.categoryId">
          <el-option v-for="c in categorys" :key="c.id" :label="c.categoryName" :value="c.id">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="文章封面">

        <el-upload class="avatar-uploader" :auto-upload="false" :show-file-list="false">
          <img v-if="articleModel.coverImg" :src="articleModel.coverImg" class="avatar"/>
          <el-icon v-else class="avatar-uploader-icon">
            <Plus/>
          </el-icon>
        </el-upload>
      </el-form-item>
      <el-form-item label="文章内容">
        <div class="editor">
          <!--          富文本编辑器-->
          <!--          <rich-text></rich-text>-->
          <el-input
              v-model="articleModel.content"
              style="width: 240px"
              :rows="2"
              type="textarea"
              placeholder="Please input"
          />
        </div>
      </el-form-item>
      <el-form-item v-if="addFlag">
        <el-button type="primary" @click="addArticle(1)">发布</el-button>
        <el-button type="info" @click="addArticle(2)">草稿</el-button>
      </el-form-item>
      <el-form-item v-if="editFlag">
        <el-button type="primary" @click="changeArticle">确定</el-button>
        <el-button type="info" @click="visibleDrawer = false">取消</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>

  <el-dialog
      v-model="dialogVisible"
      title="文章删除"
      width="500"
  >
    <span>是否要删除该文章？</span>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="deleteArticleButton">
          确定
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>


<style lang="scss" scoped>
.page-container {
  min-height: 100%;
  box-sizing: border-box;

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}

/* 抽屉样式 */
/*.avatar-uploader {
  :deep() {
    .avatar {
      width: 178px;
      height: 178px;
      display: block;
    }

    .el-upload {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }

    .el-upload:hover {
      border-color: var(--el-color-primary);
    }

    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 178px;
      height: 178px;
      text-align: center;
    }
  }
}*/
/* 抽屉样式 */
.avatar-uploader {
  :deep(.el-upload) {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
  }

  :deep(.el-upload:hover) {
    border-color: var(--el-color-primary);
  }

  :deep(.avatar) {
    width: 178px;
    height: 178px;
    display: block;
  }

  .el-icon.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    text-align: center;
  }
}


.editor {
  width: 100%;

  :deep(.ql-editor) {
    min-height: 200px;
  }
}

</style>
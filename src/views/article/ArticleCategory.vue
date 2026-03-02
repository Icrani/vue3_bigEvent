<script setup lang="ts">
import {
  Edit,
  Delete
} from '@element-plus/icons-vue'
import {ref} from 'vue'

const categorys = ref([])
const total = ref(50) // 分页总条数
const currentPage = ref(1) // 当前页码
const pageSize = ref(10) // 每页显示数量

import {deleteArticleCategoryService, getArticleCategoryService, updateArticleCategoryService} from "@/api/article.ts";

const getCategory = async () => {
  const res = await getArticleCategoryService()

  categorys.value = res.data
}
getCategory()


import {ElMessageBox} from "element-plus"
import {ElMessage} from "element-plus"

const dialogVisible = ref(false)

const categoryModel = ref({
  id: '',
  categoryName: '',
  categoryAlias: ''
})
const rules = {
  categoryName: [
    {required: true, message: '请输入分类名称', trigger: 'blur'},
  ],
  categoryAlias: [
    {required: true, message: '请输入分类别名', trigger: 'blur'},
  ]
}

const handleClose = (done: () => void) => {
  ElMessageBox.confirm('确定要关闭对话框?')
      .then(() => {
        done()
      })
      .catch(() => {
        // catch error
      })
}

const clearCategory = () => {
  categoryModel.value = {
    id: '',
    categoryName: '',
    categoryAlias: ''
  }
}


import {addArticleCategoryService} from "@/api/article.ts";

let dialogTitle = ref('')

const addCategory = () => {
  dialogTitle.value = '添加分类'
  dialogVisible.value = true
}
const updateCategory = async (row: any) => {
  dialogTitle.value = '编辑分类'
  categoryModel.value = row
  dialogVisible.value = true
}
const deleteCategory = async (row: any) => {
  dialogTitle.value = '删除分类'
  categoryModel.value = row
  dialogVisible.value = true
}

const editCategory = async () => {
  if (dialogTitle.value == '编辑分类') {
    await updateArticleCategoryService(categoryModel.value)
    ElMessage.success('编辑成功')
    await getCategory()
    clearCategory()
    dialogVisible.value = false
  } else if (dialogTitle.value == '删除分类'){
    await deleteArticleCategoryService(categoryModel.value.id)
    ElMessage.success('删除成功')
    await getCategory()
    clearCategory()
    dialogVisible.value = false
  }else if (dialogTitle.value == '添加分类'){
    await addArticleCategoryService(categoryModel.value)
    ElMessage.success('添加成功')
    await getCategory()
    clearCategory()
    dialogVisible.value = false
  }

}

</script>
<template>
  <el-card class="page-container">
    <template #header>
      <div class="header">
        <span>文章分类</span>
        <div class="extra">
          <el-button type="primary" @click="addCategory">添加分类</el-button>
        </div>
      </div>
    </template>

      <el-table :data="categorys" style="width: 100%">
        <el-table-column label="序号" width="100" type="index"></el-table-column>
        <el-table-column label="分类名称" prop="categoryName"></el-table-column>
        <el-table-column label="分类别名" prop="categoryAlias"></el-table-column>
        <el-table-column label="操作" width="100">
          <template #default="{ row }">
            <el-button @click="updateCategory(row)" :icon="Edit" circle plain type="primary"></el-button>
            <el-button @click="deleteCategory(row)" :icon="Delete" circle plain type="danger"></el-button>
          </template>
        </el-table-column>
        <template #empty>
          <el-empty description="没有数据"/>
        </template>

      </el-table>




  </el-card>


  <!-- 添加分类弹窗 -->
  <el-dialog v-model="dialogVisible" :title="dialogTitle" width="30%" :before-close="handleClose">
    <el-form :model="categoryModel" :rules="rules" label-width="100px" style="padding-right: 30px">
      <el-form-item label="分类名称" prop="categoryName">
        <el-input v-model="categoryModel.categoryName" minlength="1" maxlength="10"></el-input>
      </el-form-item>
      <el-form-item label="分类别名" prop="categoryAlias">
        <el-input v-model="categoryModel.categoryAlias" minlength="1" maxlength="15"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
        <span class="dialog-footer">
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="editCategory"> 确认 </el-button>
        </span>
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
</style>
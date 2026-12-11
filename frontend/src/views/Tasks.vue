<!--
  任务管理系统 - 任务列表页面
  作者：示例用户
  学号：DEMO-001
  班级：演示组
-->

<template>
  <div class="task-list">
    <div class="page-header">
      <h2>任务列表</h2>
      <p>管理您的所有任务，支持筛选、排序和批量操作</p>
    </div>

    <el-card class="operation-card" shadow="never">
      <el-row :gutter="20" class="operation-bar">
        <el-col :xs="24" :sm="12" :md="8">
          <el-input
            v-model="searchKeyword"
            placeholder="搜索任务标题或描述..."
            prefix-icon="Search"
            @input="handleSearch"
            clearable
          />
        </el-col>
        <el-col :xs="24" :sm="12" :md="4">
          <el-select v-model="statusFilter" placeholder="状态筛选" @change="handleFilter">
            <el-option label="全部状态" value="" />
            <el-option label="待开始" value="pending" />
            <el-option label="进行中" value="in-progress" />
            <el-option label="已完成" value="completed" />
          </el-select>
        </el-col>
        <el-col :xs="24" :sm="12" :md="4">
          <el-button type="primary" @click="$router.push('/create')">
            新建任务
          </el-button>
        </el-col>
      </el-row>
    </el-card>

    <el-card class="task-list-card" shadow="never">
      <div v-loading="loading">
        <el-table 
          :data="filteredTasks" 
          style="width: 100%"
          empty-text="暂无任务数据"
        >
          <el-table-column prop="title" label="任务标题" min-width="200">
            <template #default="{ row }">
              <div class="task-title">
                <h4 @click="editTask(row.id)" class="title-link">{{ row.title }}</h4>
                <p class="task-description">{{ row.description }}</p>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="status" label="状态" width="120">
            <template #default="{ row }">
              <el-tag :type="getStatusType(row.status)" size="small">
                {{ getStatusText(row.status) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="priority" label="优先级" width="120">
            <template #default="{ row }">
              <el-tag :type="getPriorityType(row.priority)" size="small">
                {{ getPriorityText(row.priority) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="assignedTo" label="负责人" width="100" />
          <el-table-column prop="dueDate" label="截止时间" width="120" />
          <el-table-column label="操作" width="180">
            <template #default="{ row }">
              <el-button size="small" @click="editTask(row.id)">
                编辑
              </el-button>
              <el-button size="small" type="danger" @click="deleteTask(row.id)">
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-card>
  </div>
</template>

<script>
import { computed, ref, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

export default {
  name: 'TasksView',
  setup() {
    const store = useStore()
    const router = useRouter()

    const loading = computed(() => store.state.loading)
    const tasks = computed(() => store.state.tasks)

    const searchKeyword = ref('')
    const statusFilter = ref('')

    const filteredTasks = computed(() => {
      let result = [...tasks.value]

      if (searchKeyword.value) {
        const keyword = searchKeyword.value.toLowerCase()
        result = result.filter(task => 
          task.title.toLowerCase().includes(keyword) ||
          task.description.toLowerCase().includes(keyword)
        )
      }

      if (statusFilter.value) {
        result = result.filter(task => task.status === statusFilter.value)
      }

      return result
    })

    const handleSearch = () => {}
    const handleFilter = () => {}

    const editTask = (taskId) => {
      router.push(`/edit/${taskId}`)
    }

    const deleteTask = async (taskId) => {
      try {
        await ElMessageBox.confirm('确定要删除这个任务吗？', '确认删除', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
        await store.dispatch('deleteTask', taskId)
        ElMessage.success('任务删除成功')
      } catch (error) {
        if (error !== 'cancel') {
          ElMessage.error('删除失败')
        }
      }
    }

    const getStatusType = (status) => {
      const types = {
        'completed': 'success',
        'in-progress': 'warning',
        'pending': 'danger'
      }
      return types[status] || 'info'
    }

    const getStatusText = (status) => {
      const texts = {
        'completed': '已完成',
        'in-progress': '进行中',
        'pending': '待开始'
      }
      return texts[status] || status
    }

    const getPriorityType = (priority) => {
      const types = {
        'high': 'danger',
        'medium': 'warning',
        'low': 'success'
      }
      return types[priority] || 'info'
    }

    const getPriorityText = (priority) => {
      const texts = {
        'high': '高优先级',
        'medium': '中优先级',
        'low': '低优先级'
      }
      return texts[priority] || priority
    }

    onMounted(() => {
      store.dispatch('fetchTasks')
    })

    return {
      loading,
      tasks,
      searchKeyword,
      statusFilter,
      filteredTasks,
      handleSearch,
      handleFilter,
      editTask,
      deleteTask,
      getStatusType,
      getStatusText,
      getPriorityType,
      getPriorityText
    }
  }
}
</script>

<style scoped>
.task-list {
  padding: 20px;
}

.page-header {
  margin-bottom: 20px;
}

.page-header h2 {
  color: #303133;
  margin-bottom: 10px;
}

.page-header p {
  color: #606266;
  margin: 0;
}

.operation-card, .task-list-card {
  margin-bottom: 20px;
}

.operation-bar {
  align-items: center;
}

.task-title {
  cursor: pointer;
}

.title-link {
  color: #409eff;
  margin: 0 0 5px 0;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.3s;
}

.title-link:hover {
  color: #66b1ff;
}

.task-description {
  margin: 0;
  color: #909399;
  font-size: 12px;
}
</style> 
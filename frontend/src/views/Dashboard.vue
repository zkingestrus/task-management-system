<!--
  任务管理系统 - 任务概览页面
  作者：示例用户
  学号：DEMO-001
  班级：演示组
-->

<template>
  <div class="dashboard">
    <!-- 页面标题 -->
    <div class="page-header">
      <h2>任务概览</h2>
      <p>欢迎回来，{{ studentInfo.name }}！这里是您的任务概览。</p>
    </div>

    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :xs="24" :sm="12" :md="6" v-for="stat in statsCards" :key="stat.type">
        <el-card class="stat-card" :class="stat.class" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon">
              <el-icon :size="30">
                <component :is="stat.icon" />
              </el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ stat.value }}</h3>
              <p>{{ stat.label }}</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 图表和列表区域 -->
    <el-row :gutter="20" class="content-row">
      <!-- 任务完成情况图表 -->
      <el-col :xs="24" :md="12">
        <el-card class="chart-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>任务完成情况</span>
              <el-tag type="success">完成率: {{ completionRate }}%</el-tag>
            </div>
          </template>
          <div class="progress-chart">
            <div class="progress-item" v-for="item in progressData" :key="item.status">
              <div class="progress-info">
                <span>{{ item.label }}</span>
                <span>{{ item.count }}</span>
              </div>
              <el-progress 
                :percentage="item.percentage" 
                :color="item.color"
                :stroke-width="8"
              />
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 最近任务 -->
      <el-col :xs="24" :md="12">
        <el-card class="recent-tasks-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>最近任务</span>
              <el-button type="primary" size="small" @click="$router.push('/tasks')">
                查看全部
              </el-button>
            </div>
          </template>
          <div class="recent-tasks">
            <div v-loading="loading">
              <div 
                v-for="task in recentTasks" 
                :key="task.id" 
                class="task-item"
                @click="goToTaskDetail(task.id)"
              >
                <div class="task-info">
                  <h4>{{ task.title }}</h4>
                  <p>{{ task.description }}</p>
                  <div class="task-meta">
                    <el-tag :type="getStatusType(task.status)" size="small">
                      {{ getStatusText(task.status) }}
                    </el-tag>
                    <el-tag :type="getPriorityType(task.priority)" size="small">
                      {{ getPriorityText(task.priority) }}
                    </el-tag>
                    <span class="due-date">截止：{{ task.dueDate }}</span>
                  </div>
                </div>
              </div>
              <div v-if="recentTasks.length === 0" class="empty-state">
                <el-empty description="暂无任务数据">
                  <el-button type="primary" @click="$router.push('/create')">
                    创建第一个任务
                  </el-button>
                </el-empty>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 快速操作 -->
    <el-row :gutter="20" class="quick-actions">
      <el-col :span="24">
        <el-card shadow="hover">
          <template #header>
            <span>快速操作</span>
          </template>
          <div class="actions-content">
            <el-button 
              type="primary" 
              size="large" 
              @click="$router.push('/create')"
              :icon="Plus"
            >
              创建新任务
            </el-button>
            <el-button 
              type="success" 
              size="large" 
              @click="$router.push('/tasks')"
              :icon="List"
            >
              查看所有任务
            </el-button>
            <el-button 
              type="info" 
              size="large" 
              @click="$router.push('/profile')"
              :icon="User"
            >
              个人信息
            </el-button>
            <el-button 
              type="warning" 
              size="large" 
              @click="refreshData"
              :icon="Refresh"
              :loading="loading"
            >
              刷新数据
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

export default {
  name: 'DashboardView',
  setup() {
    const store = useStore()
    const router = useRouter()

    // 响应式数据
    const loading = computed(() => store.state.loading)
    const tasks = computed(() => store.state.tasks)
    const taskStats = computed(() => store.state.taskStats)
    const studentInfo = computed(() => store.state.studentInfo)
    const completionRate = computed(() => store.getters.completionRate)

    // 统计卡片数据
    const statsCards = computed(() => [
      {
        type: 'total',
        label: '总任务数',
        value: taskStats.value.total,
        icon: 'Document',
        class: 'total-card'
      },
      {
        type: 'completed',
        label: '已完成',
        value: taskStats.value.completed,
        icon: 'Check',
        class: 'completed-card'
      },
      {
        type: 'inProgress',
        label: '进行中',
        value: taskStats.value.inProgress,
        icon: 'Clock',
        class: 'progress-card'
      },
      {
        type: 'pending',
        label: '待开始',
        value: taskStats.value.pending,
        icon: 'Warning',
        class: 'pending-card'
      }
    ])

    // 进度数据
    const progressData = computed(() => {
      const total = taskStats.value.total || 1
      return [
        {
          status: 'completed',
          label: '已完成',
          count: taskStats.value.completed,
          percentage: Math.round((taskStats.value.completed / total) * 100),
          color: '#67c23a'
        },
        {
          status: 'inProgress',
          label: '进行中',
          count: taskStats.value.inProgress,
          percentage: Math.round((taskStats.value.inProgress / total) * 100),
          color: '#e6a23c'
        },
        {
          status: 'pending',
          label: '待开始',
          count: taskStats.value.pending,
          percentage: Math.round((taskStats.value.pending / total) * 100),
          color: '#f56c6c'
        }
      ]
    })

    // 最近任务（按创建时间排序，取前5个）
    const recentTasks = computed(() => {
      return [...tasks.value]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5)
    })

    // 方法
    const refreshData = async () => {
      await store.dispatch('fetchTasks')
    }

    const goToTaskDetail = (taskId) => {
      router.push(`/edit/${taskId}`)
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

    // 生命周期
    onMounted(() => {
      store.dispatch('fetchTasks')
    })

    return {
      loading,
      tasks,
      taskStats,
      studentInfo,
      completionRate,
      statsCards,
      progressData,
      recentTasks,
      refreshData,
      goToTaskDetail,
      getStatusType,
      getStatusText,
      getPriorityType,
      getPriorityText
    }
  }
}
</script>

<style scoped>
.dashboard {
  padding: 20px;
}

.page-header {
  margin-bottom: 30px;
}

.page-header h2 {
  color: #303133;
  margin-bottom: 10px;
}

.page-header p {
  color: #606266;
  margin: 0;
}

.stats-row {
  margin-bottom: 30px;
}

.stat-card {
  height: 120px;
  border-left: 4px solid #409eff;
  transition: all 0.3s;
}

.stat-card:hover {
  transform: translateY(-2px);
}

.stat-card.total-card {
  border-left-color: #409eff;
}

.stat-card.completed-card {
  border-left-color: #67c23a;
}

.stat-card.progress-card {
  border-left-color: #e6a23c;
}

.stat-card.pending-card {
  border-left-color: #f56c6c;
}

.stat-content {
  display: flex;
  align-items: center;
  height: 100%;
}

.stat-icon {
  margin-right: 20px;
  color: #409eff;
}

.total-card .stat-icon {
  color: #409eff;
}

.completed-card .stat-icon {
  color: #67c23a;
}

.progress-card .stat-icon {
  color: #e6a23c;
}

.pending-card .stat-icon {
  color: #f56c6c;
}

.stat-info h3 {
  font-size: 32px;
  font-weight: bold;
  margin: 0 0 5px 0;
  color: #303133;
}

.stat-info p {
  margin: 0;
  color: #606266;
  font-size: 14px;
}

.content-row {
  margin-bottom: 30px;
}

.chart-card, .recent-tasks-card {
  height: 400px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.progress-chart {
  padding: 20px 0;
}

.progress-item {
  margin-bottom: 20px;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 14px;
  color: #606266;
}

.recent-tasks {
  max-height: 320px;
  overflow-y: auto;
}

.task-item {
  padding: 15px;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background-color 0.3s;
}

.task-item:hover {
  background-color: #f8f9fa;
}

.task-item:last-child {
  border-bottom: none;
}

.task-info h4 {
  margin: 0 0 8px 0;
  color: #303133;
  font-size: 16px;
}

.task-info p {
  margin: 0 0 10px 0;
  color: #606266;
  font-size: 14px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.task-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.due-date {
  color: #909399;
  font-size: 12px;
}

.quick-actions {
  margin-bottom: 20px;
}

.actions-content {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
}

@media (max-width: 768px) {
  .dashboard {
    padding: 10px;
  }
  
  .actions-content {
    flex-direction: column;
  }
  
  .actions-content .el-button {
    width: 100%;
  }
}
</style> 
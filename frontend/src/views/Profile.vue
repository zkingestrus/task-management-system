<!--
  任务管理系统 - 个人信息页面
  作者：示例用户
  学号：DEMO-001
  班级：演示组
-->

<template>
  <div class="profile">
    <!-- 页面标题 -->
    <div class="page-header">
      <h2>个人信息</h2>
      <p>查看学生个人信息、项目说明和系统介绍</p>
    </div>

    <el-row :gutter="20">
      <!-- 个人信息卡片 -->
      <el-col :xs="24" :md="8">
        <el-card class="profile-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>个人信息</span>
              <el-tag type="success">学生</el-tag>
            </div>
          </template>
          <div class="profile-content">
            <div class="avatar-section">
              <el-avatar :size="80" :src="studentInfo.avatar" />
              <h3>{{ studentInfo.name }}</h3>
              <p class="student-id">学号：{{ studentInfo.studentId }}</p>
            </div>
            <div class="info-section">
              <div class="info-item">
                <span class="label">班级：</span>
                <span class="value">{{ studentInfo.class }}</span>
              </div>
              <div class="info-item">
                <span class="label">专业：</span>
                <span class="value">{{ studentInfo.major }}</span>
              </div>
              <div class="info-item">
                <span class="label">邮箱：</span>
                <span class="value">{{ studentInfo.email }}</span>
              </div>
              <div class="info-item">
                <el-icon><Phone /></el-icon>
                <span class="label">电话：</span>
                <span class="value">{{ studentInfo.phone }}</span>
              </div>
              <div class="info-item">
                <el-icon><Location /></el-icon>
                <span class="label">地址：</span>
                <span class="value">{{ studentInfo.address }}</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 项目介绍 -->
      <el-col :xs="24" :md="16">
        <el-card class="project-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>项目介绍</span>
              <el-tag type="primary">Vue.js</el-tag>
            </div>
          </template>
          <div class="project-content">
            <h3>任务管理系统</h3>
            <p class="project-description">
              这是一个基于Vue.js开发的任务管理系统，实现了完整的任务增删改查功能，
              包含任务概览、任务列表、任务创建/编辑和个人信息四个主要页面。
              系统采用现代化的前端技术栈，提供了良好的用户体验和响应式设计。
            </p>
            
            <div class="tech-stack">
              <h4>技术栈</h4>
              <div class="tech-tags">
                <el-tag type="success" effect="plain">Vue.js 3</el-tag>
                <el-tag type="warning" effect="plain">Vue Router</el-tag>
                <el-tag type="info" effect="plain">Vuex</el-tag>
                <el-tag type="primary" effect="plain">Element Plus</el-tag>
                <el-tag type="danger" effect="plain">Axios</el-tag>
                <el-tag type="warning" effect="plain">Node.js</el-tag>
                <el-tag type="success" effect="plain">Express</el-tag>
              </div>
            </div>

            <div class="features">
              <h4>主要功能</h4>
              <ul class="feature-list">
                <li>
                  <el-icon><Check /></el-icon>
                  <span>任务管理：支持任务的创建、编辑、删除和状态更新</span>
                </li>
                <li>
                  <el-icon><Check /></el-icon>
                  <span>数据可视化：仪表板展示任务统计和完成进度</span>
                </li>
                <li>
                  <el-icon><Check /></el-icon>
                  <span>筛选排序：支持多条件筛选和排序功能</span>
                </li>
                <li>
                  <el-icon><Check /></el-icon>
                  <span>响应式设计：适配多种设备和屏幕尺寸</span>
                </li>
                <li>
                  <el-icon><Check /></el-icon>
                  <span>状态管理：使用Vuex进行全局状态管理</span>
                </li>
                <li>
                  <el-icon><Check /></el-icon>
                  <span>路由管理：使用Vue Router实现单页面应用</span>
                </li>
              </ul>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 任务统计 -->
    <el-row :gutter="20" class="stats-section">
      <el-col :span="24">
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span>个人任务统计</span>
              <el-tag type="info">实时数据</el-tag>
            </div>
          </template>
          <el-row :gutter="20">
            <el-col :xs="6" :sm="6" :md="6" v-for="stat in personalStats" :key="stat.key">
              <div class="stat-item">
                <div class="stat-icon" :class="stat.class">
                  <el-icon :size="24">
                    <component :is="stat.icon" />
                  </el-icon>
                </div>
                <div class="stat-content">
                  <h4>{{ stat.value }}</h4>
                  <p>{{ stat.label }}</p>
                </div>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </el-col>
    </el-row>

    <!-- 项目要求完成度 -->
    <el-row :gutter="20" class="requirements-section">
      <el-col :span="24">
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span>项目要求完成度</span>
              <el-tag type="success">100%</el-tag>
            </div>
          </template>
          <div class="requirements-content">
            <h4>基础要求</h4>
            <div class="requirement-list">
              <div class="requirement-item" v-for="req in basicRequirements" :key="req.id">
                <el-icon class="check-icon"><Check /></el-icon>
                <span>{{ req.text }}</span>
              </div>
            </div>
            
            <h4>加分项</h4>
            <div class="requirement-list">
              <div class="requirement-item" v-for="req in bonusRequirements" :key="req.id">
                <el-icon class="check-icon"><Check /></el-icon>
                <span>{{ req.text }}</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 项目结构 -->
    <el-row :gutter="20" class="structure-section">
      <el-col :span="24">
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span>项目结构</span>
              <el-tag type="info">代码组织</el-tag>
            </div>
          </template>
          <div class="structure-content">
            <el-tree :data="projectStructure" :props="treeProps" default-expand-all />
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'

export default {
  name: 'ProfileView',
  setup() {
    const store = useStore()
    
    // 获取学生信息和任务统计
    const studentInfo = computed(() => store.state.studentInfo)
    const taskStats = computed(() => store.state.taskStats)
    const completionRate = computed(() => store.getters.completionRate)

    // 个人统计数据
    const personalStats = computed(() => [
      {
        key: 'total',
        label: '总任务数',
        value: taskStats.value.total,
        icon: 'Document',
        class: 'total-stat'
      },
      {
        key: 'completed',
        label: '已完成',
        value: taskStats.value.completed,
        icon: 'Check',
        class: 'completed-stat'
      },
      {
        key: 'inProgress',
        label: '进行中',
        value: taskStats.value.inProgress,
        icon: 'Clock',
        class: 'progress-stat'
      },
      {
        key: 'rate',
        label: '完成率',
        value: `${completionRate.value}%`,
        icon: 'TrendCharts',
        class: 'rate-stat'
      }
    ])

    // 基础要求
    const basicRequirements = [
      { id: 1, text: '使用Vue.js开发具有实际功能的前端页面' },
      { id: 2, text: '项目包含至少3个Vue组件（Dashboard、TaskList、CreateTask、Profile）' },
      { id: 3, text: '实现数据绑定（插值表达式）' },
      { id: 4, text: '使用指令（v-if, v-for, v-bind, v-on等）' },
      { id: 5, text: '实现组件通信（props, $emit）' },
      { id: 6, text: '应用生命周期钩子函数' },
      { id: 7, text: '使用计算属性和侦听器' }
    ]

    // 加分项
    const bonusRequirements = [
      { id: 1, text: '使用Vue CLI搭建项目工程' },
      { id: 2, text: '使用Vue Router实现路由功能' },
      { id: 3, text: '使用Vuex进行状态管理' },
      { id: 4, text: '使用axios进行API数据交互' },
      { id: 5, text: '使用Node.js创建后端服务' },
      { id: 6, text: '个人信息标识完整' },
      { id: 7, text: '数据内容个性化' }
    ]

    // 项目结构
    const projectStructure = [
      {
        label: '任务管理系统',
        children: [
          {
            label: 'frontend (Vue.js前端)',
            children: [
              { label: 'src/views - 页面组件' },
              { label: 'src/components - 通用组件' },
              { label: 'src/store - Vuex状态管理' },
              { label: 'src/router - 路由配置' },
              { label: 'src/App.vue - 根组件' },
              { label: 'src/main.js - 入口文件' }
            ]
          },
          {
            label: 'backend (Node.js后端)',
            children: [
              { label: 'routes - 路由处理' },
              { label: 'models - 数据模型' },
              { label: 'controllers - 控制器' },
              { label: 'app.js - 应用入口' }
            ]
          }
        ]
      }
    ]

    const treeProps = {
      children: 'children',
      label: 'label'
    }

    return {
      studentInfo,
      taskStats,
      completionRate,
      personalStats,
      basicRequirements,
      bonusRequirements,
      projectStructure,
      treeProps
    }
  }
}
</script>

<style scoped>
.profile {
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

.profile-card, .project-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.avatar-section {
  text-align: center;
  margin-bottom: 20px;
}

.avatar-section h3 {
  margin: 15px 0 5px 0;
  color: #303133;
}

.student-id {
  color: #409eff;
  font-weight: bold;
  margin: 0;
}

.info-section {
  margin-top: 20px;
}

.info-item {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.info-item .el-icon {
  margin-right: 10px;
  color: #409eff;
}

.info-item .label {
  font-weight: bold;
  margin-right: 10px;
  color: #606266;
}

.info-item .value {
  color: #303133;
}

.project-content h3 {
  color: #303133;
  margin-bottom: 15px;
}

.project-description {
  color: #606266;
  line-height: 1.6;
  margin-bottom: 20px;
}

.tech-stack, .features {
  margin-bottom: 20px;
}

.tech-stack h4, .features h4 {
  color: #303133;
  margin-bottom: 10px;
}

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.feature-list {
  list-style: none;
  padding: 0;
}

.feature-list li {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  color: #606266;
}

.feature-list .el-icon {
  color: #67c23a;
  margin-right: 10px;
}

.stats-section, .requirements-section, .structure-section {
  margin-top: 20px;
}

.stat-item {
  display: flex;
  align-items: center;
  padding: 15px;
  text-align: center;
  flex-direction: column;
}

.stat-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.total-stat {
  background-color: #ecf5ff;
  color: #409eff;
}

.completed-stat {
  background-color: #f0f9ff;
  color: #67c23a;
}

.progress-stat {
  background-color: #fdf6ec;
  color: #e6a23c;
}

.rate-stat {
  background-color: #fef0f0;
  color: #f56c6c;
}

.stat-content h4 {
  margin: 0 0 5px 0;
  color: #303133;
  font-size: 20px;
}

.stat-content p {
  margin: 0;
  color: #606266;
  font-size: 14px;
}

.requirements-content h4 {
  color: #303133;
  margin: 20px 0 15px 0;
}

.requirements-content h4:first-child {
  margin-top: 0;
}

.requirement-list {
  margin-bottom: 20px;
}

.requirement-item {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  color: #606266;
}

.check-icon {
  color: #67c23a;
  margin-right: 10px;
}

.structure-content {
  padding: 10px 0;
}

@media (max-width: 768px) {
  .profile {
    padding: 10px;
  }
  
  .tech-tags {
    justify-content: center;
  }
  
  .stat-item {
    margin-bottom: 20px;
  }
}
</style> 
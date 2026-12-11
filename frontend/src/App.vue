<!--
  任务管理系统 - 根组件
  作者：示例用户
  学号：DEMO-001
  班级：演示组
-->

<template>
  <div id="app">
    <!-- 顶部导航栏 -->
    <el-header class="header">
      <div class="header-content">
        <h1 class="title">
          <el-icon><Management /></el-icon>
          任务管理系统 - 演示组
        </h1>
        <div class="user-info">
          <span>{{ studentInfo.name }} ({{ studentInfo.studentId }})</span>
        </div>
      </div>
    </el-header>

    <!-- 主要内容区域 -->
    <el-container>
      <!-- 侧边栏导航 -->
      <el-aside width="200px" class="sidebar">
        <el-menu
          :default-active="$route.path"
          router
          mode="vertical"
          class="menu"
        >
          <el-menu-item index="/">
            <el-icon><Monitor /></el-icon>
            <span>任务概览</span>
          </el-menu-item>
          <el-menu-item index="/tasks">
            <el-icon><List /></el-icon>
            <span>任务列表</span>
          </el-menu-item>
          <el-menu-item index="/create">
            <el-icon><Plus /></el-icon>
            <span>创建任务</span>
          </el-menu-item>
          <el-menu-item index="/profile">
            <el-icon><User /></el-icon>
            <span>个人信息</span>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <!-- 主要内容 -->
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>

    <!-- 页脚 -->
    <el-footer class="footer">
      <div class="footer-content">
        <p>&copy; 2024 任务管理系统 - 示例用户 (学号: DEMO-001) | 演示组</p>
        <p>版权所有，仅供学习交流使用</p>
      </div>
    </el-footer>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'

export default {
  name: 'App',
  setup() {
    const store = useStore()
    
    // 获取学生信息
    const studentInfo = computed(() => store.state.studentInfo)
    
    return {
      studentInfo
    }
  }
}
</script>

<style>
#app {
  font-family: 'Helvetica Neue', Arial, sans-serif;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

body {
  margin: 0;
  padding: 0;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  padding: 0 20px;
}

.title {
  margin: 0;
  font-size: 20px;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-info {
  font-size: 14px;
  opacity: 0.9;
}

.el-container {
  flex: 1;
}

.sidebar {
  background-color: #f8f9fa;
  border-right: 1px solid #e9ecef;
}

.menu {
  border-right: none;
  height: 100%;
}

.main-content {
  padding: 20px;
  background-color: #f5f5f5;
}

.footer {
  background-color: #343a40;
  color: white;
  text-align: center;
  padding: 20px;
  margin-top: auto;
}

.footer-content p {
  margin: 5px 0;
  font-size: 14px;
}

.footer-content p:first-child {
  font-weight: bold;
}
</style> 
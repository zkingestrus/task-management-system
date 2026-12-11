/**
 * 任务管理系统 - Vuex状态管理
 * 作者：示例用户
 * 学号：DEMO-001
 * 班级：演示组
 */

import { createStore } from 'vuex'
import axios from 'axios'

// 配置axios基础URL
axios.defaults.baseURL = 'http://localhost:3000/api'

export default createStore({
  state: {
    // 学生个人信息
    studentInfo: {
      name: '示例用户',
      studentId: 'DEMO-001',
      class: '演示组',
      major: '云计算技术应用',
      email: 'demo@example.com',
      phone: '000-0000',
      avatar: 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'
    },

    // 任务列表
    tasks: [],

    // 任务统计信息
    taskStats: {
      total: 0,
      completed: 0,
      pending: 0,
      inProgress: 0
    },

    // 加载状态
    loading: false,

    // 当前编辑的任务
    currentTask: null
  },

  getters: {
    // 已完成任务
    completedTasks: (state) => {
      return state.tasks.filter(task => task.status === 'completed')
    },

    // 进行中任务
    pendingTasks: (state) => {
      return state.tasks.filter(task => task.status === 'pending')
    },

    // 进行中任务
    inProgressTasks: (state) => {
      return state.tasks.filter(task => task.status === 'in-progress')
    },

    // 任务完成率
    completionRate: (state) => {
      if (state.tasks.length === 0) return 0
      return Math.round((state.taskStats.completed / state.tasks.length) * 100)
    },

    // 根据ID获取任务
    getTaskById: (state) => (id) => {
      return state.tasks.find(task => task.id === id)
    }
  },

  mutations: {
    // 设置加载状态
    SET_LOADING(state, status) {
      state.loading = status
    },

    // 设置任务列表
    SET_TASKS(state, tasks) {
      state.tasks = tasks
      // 直接调用UPDATE_TASK_STATS mutation
      const total = state.tasks.length
      const completed = state.tasks.filter(task => task.status === 'completed').length
      const pending = state.tasks.filter(task => task.status === 'pending').length
      const inProgress = state.tasks.filter(task => task.status === 'in-progress').length
      
      state.taskStats = { total, completed, pending, inProgress }
    },

    // 添加任务
    ADD_TASK(state, task) {
      state.tasks.push(task)
      // 更新统计
      const total = state.tasks.length
      const completed = state.tasks.filter(task => task.status === 'completed').length
      const pending = state.tasks.filter(task => task.status === 'pending').length
      const inProgress = state.tasks.filter(task => task.status === 'in-progress').length
      
      state.taskStats = { total, completed, pending, inProgress }
    },

    // 更新任务
    UPDATE_TASK(state, updatedTask) {
      const index = state.tasks.findIndex(task => task.id === updatedTask.id)
      if (index !== -1) {
        state.tasks.splice(index, 1, updatedTask)
        // 更新统计
        const total = state.tasks.length
        const completed = state.tasks.filter(task => task.status === 'completed').length
        const pending = state.tasks.filter(task => task.status === 'pending').length
        const inProgress = state.tasks.filter(task => task.status === 'in-progress').length
        
        state.taskStats = { total, completed, pending, inProgress }
      }
    },

    // 删除任务
    DELETE_TASK(state, taskId) {
      state.tasks = state.tasks.filter(task => task.id !== taskId)
      // 更新统计
      const total = state.tasks.length
      const completed = state.tasks.filter(task => task.status === 'completed').length
      const pending = state.tasks.filter(task => task.status === 'pending').length
      const inProgress = state.tasks.filter(task => task.status === 'in-progress').length
      
      state.taskStats = { total, completed, pending, inProgress }
    },

    // 设置当前任务
    SET_CURRENT_TASK(state, task) {
      state.currentTask = task
    }
  },

  actions: {
    // 获取所有任务
    async fetchTasks({ commit }) {
      try {
        commit('SET_LOADING', true)
        const response = await axios.get('/tasks')
        commit('SET_TASKS', response.data)
      } catch (error) {
        console.error('获取任务列表失败:', error)
        // 如果后端不可用，使用模拟数据
        const mockTasks = [
          {
            id: 1,
            title: '完成Vue.js项目作业',
            description: '开发任务管理系统，包含前端和后端',
            status: 'in-progress',
            priority: 'high',
            dueDate: '2024-01-20',
            createdAt: '2024-01-10',
            assignedTo: '示例用户',
            category: '学习任务'
          },
          {
            id: 2,
            title: '学习Vuex状态管理',
            description: '深入理解Vuex的核心概念和应用场景',
            status: 'completed',
            priority: 'medium',
            dueDate: '2024-01-15',
            createdAt: '2024-01-08',
            assignedTo: '示例用户',
            category: '学习任务'
          },
          {
            id: 3,
            title: '配置开发环境',
            description: '安装Node.js、Vue CLI等开发工具',
            status: 'completed',
            priority: 'high',
            dueDate: '2024-01-10',
            createdAt: '2024-01-05',
            assignedTo: '示例用户',
            category: '环境配置'
          },
          {
            id: 4,
            title: '设计数据库结构',
            description: '设计任务管理系统的数据库表结构',
            status: 'pending',
            priority: 'medium',
            dueDate: '2024-01-25',
            createdAt: '2024-01-12',
            assignedTo: '示例用户',
            category: '设计任务'
          }
        ]
        commit('SET_TASKS', mockTasks)
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // 创建任务
    async createTask({ commit }, taskData) {
      try {
        commit('SET_LOADING', true)
        const response = await axios.post('/tasks', taskData)
        commit('ADD_TASK', response.data)
        return response.data
      } catch (error) {
        console.error('创建任务失败:', error)
        // 模拟创建任务
        const newTask = {
          id: Date.now(),
          createdAt: new Date().toISOString().split('T')[0],
          assignedTo: '示例用户',
          ...taskData
        }
        commit('ADD_TASK', newTask)
        return newTask
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // 更新任务
    async updateTask({ commit }, { id, taskData }) {
      try {
        commit('SET_LOADING', true)
        const response = await axios.put(`/tasks/${id}`, taskData)
        commit('UPDATE_TASK', response.data)
        return response.data
      } catch (error) {
        console.error('更新任务失败:', error)
        // 模拟更新任务
        const updatedTask = { id, ...taskData }
        commit('UPDATE_TASK', updatedTask)
        return updatedTask
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // 删除任务
    async deleteTask({ commit }, taskId) {
      try {
        commit('SET_LOADING', true)
        await axios.delete(`/tasks/${taskId}`)
        commit('DELETE_TASK', taskId)
      } catch (error) {
        console.error('删除任务失败:', error)
        // 模拟删除任务
        commit('DELETE_TASK', taskId)
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // 更新任务状态
    async updateTaskStatus({ dispatch, state }, { id, status }) {
      const task = state.tasks.find(t => t.id === id)
      if (task) {
        const updatedTask = { ...task, status }
        await dispatch('updateTask', { id, taskData: updatedTask })
      }
    }
  }
}) 
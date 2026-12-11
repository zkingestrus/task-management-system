/**
 * 任务管理系统 - 路由配置
 * 作者：示例用户
 * 学号：DEMO-001
 * 班级：演示组
 */

import { createRouter, createWebHistory } from 'vue-router'

// 路由组件懒加载
const Dashboard = () => import('../views/Dashboard.vue')
const Tasks = () => import('../views/Tasks.vue')
const CreateTask = () => import('../views/CreateTask.vue')
const Profile = () => import('../views/Profile.vue')

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard,
    meta: {
      title: '任务概览 - 任务管理系统',
      description: '查看任务统计和概览',
      author: '示例用户 - DEMO-001'
    }
  },
  {
    path: '/tasks',
    name: 'Tasks',
    component: Tasks,
    meta: {
      title: '任务列表 - 任务管理系统',
      description: '查看和管理所有任务',
      author: '示例用户 - DEMO-001'
    }
  },
  {
    path: '/create',
    name: 'CreateTask',
    component: CreateTask,
    meta: {
      title: '创建任务 - 任务管理系统',
      description: '创建新的任务',
      author: '示例用户 - DEMO-001'
    }
  },
  {
    path: '/edit/:id',
    name: 'EditTask',
    component: CreateTask,
    props: true,
    meta: {
      title: '编辑任务 - 任务管理系统',
      description: '编辑现有任务',
      author: '示例用户 - DEMO-001'
    }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: {
      title: '个人信息 - 示例用户 (DEMO-001)',
      description: '查看个人信息和项目说明',
      author: '示例用户 - DEMO-001'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫：设置页面标题和作者信息
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = to.meta.title
  }
  
  // 添加作者元信息
  if (to.meta.author) {
    let authorMeta = document.querySelector('meta[name="author"]')
    if (!authorMeta) {
      authorMeta = document.createElement('meta')
      authorMeta.setAttribute('name', 'author')
      document.head.appendChild(authorMeta)
    }
    authorMeta.setAttribute('content', to.meta.author)
  }
  
  // 添加描述元信息
  if (to.meta.description) {
    let descMeta = document.querySelector('meta[name="description"]')
    if (!descMeta) {
      descMeta = document.createElement('meta')
      descMeta.setAttribute('name', 'description')
      document.head.appendChild(descMeta)
    }
    descMeta.setAttribute('content', to.meta.description)
  }
  
  next()
})

export default router 
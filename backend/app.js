/**
 * 任务管理系统 - 后端服务
 * 作者：示例用户
 * 学号：DEMO-001
 * 班级：演示组
 */

const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const { v4: uuidv4 } = require('uuid')

const app = express()
const PORT = process.env.PORT || 3000

// 中间件配置
app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

// 模拟数据库 - 存储任务数据
let tasks = [
  {
    id: 1,
    title: '完成Vue.js项目作业',
    description: '开发任务管理系统，包含前端和后端',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2024-01-20',
    createdAt: '2024-01-10',
    assignedTo: '示例用户',
    category: '学习任务',
    tags: ['Vue.js', '前端开发', '学习'],
    progress: 60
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
    category: '学习任务',
    tags: ['Vuex', '状态管理'],
    progress: 100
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
    category: '环境配置',
    tags: ['环境配置', '开发工具'],
    progress: 100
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
    category: '设计任务',
    tags: ['数据库', '设计'],
    progress: 0
  }
]

// 学生信息
const studentInfo = {
  name: '示例用户',
  studentId: 'DEMO-001',
  class: '演示组',
  major: '云计算技术应用',
  email: 'demo@example.com',
  phone: '000-0000',
  address: '示例城市',
  avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
}

// 工具函数：生成新的任务ID
const generateTaskId = () => {
  return Math.max(...tasks.map(t => t.id), 0) + 1
}

// 根路由 - 系统信息
app.get('/', (req, res) => {
  res.json({
    message: '任务管理系统API',
    author: '示例用户',
    studentId: 'DEMO-001',
    class: '演示组',
    version: '1.0.0',
    endpoints: {
      tasks: '/api/tasks',
      student: '/api/student'
    }
  })
})

// API路由前缀
app.use('/api', (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`)
  next()
})

// 获取所有任务
app.get('/api/tasks', (req, res) => {
  const { status, priority, category, search } = req.query
  
  let filteredTasks = [...tasks]
  
  // 状态筛选
  if (status) {
    filteredTasks = filteredTasks.filter(task => task.status === status)
  }
  
  // 优先级筛选
  if (priority) {
    filteredTasks = filteredTasks.filter(task => task.priority === priority)
  }
  
  // 分类筛选
  if (category) {
    filteredTasks = filteredTasks.filter(task => task.category === category)
  }
  
  // 搜索筛选
  if (search) {
    const searchLower = search.toLowerCase()
    filteredTasks = filteredTasks.filter(task => 
      task.title.toLowerCase().includes(searchLower) ||
      task.description.toLowerCase().includes(searchLower)
    )
  }
  
  res.json(filteredTasks)
})

// 根据ID获取单个任务
app.get('/api/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id)
  const task = tasks.find(t => t.id === taskId)
  
  if (!task) {
    return res.status(404).json({ 
      error: '任务不存在',
      message: `ID为 ${taskId} 的任务未找到`
    })
  }
  
  res.json(task)
})

// 创建新任务
app.post('/api/tasks', (req, res) => {
  const { title, description, status, priority, category, dueDate, tags } = req.body
  
  // 验证必填字段
  if (!title || !description) {
    return res.status(400).json({
      error: '参数错误',
      message: '任务标题和描述为必填项'
    })
  }
  
  const newTask = {
    id: generateTaskId(),
    title,
    description,
    status: status || 'pending',
    priority: priority || 'medium',
    category: category || '其他',
    dueDate: dueDate || new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString().split('T')[0],
    assignedTo: '示例用户',
    tags: tags || [],
    progress: 0
  }
  
  tasks.push(newTask)
  
  res.status(201).json({
    message: '任务创建成功',
    task: newTask
  })
})

// 更新任务
app.put('/api/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id)
  const taskIndex = tasks.findIndex(t => t.id === taskId)
  
  if (taskIndex === -1) {
    return res.status(404).json({
      error: '任务不存在',
      message: `ID为 ${taskId} 的任务未找到`
    })
  }
  
  const updatedTask = {
    ...tasks[taskIndex],
    ...req.body,
    id: taskId // 确保ID不被修改
  }
  
  tasks[taskIndex] = updatedTask
  
  res.json({
    message: '任务更新成功',
    task: updatedTask
  })
})

// 删除任务
app.delete('/api/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id)
  const taskIndex = tasks.findIndex(t => t.id === taskId)
  
  if (taskIndex === -1) {
    return res.status(404).json({
      error: '任务不存在',
      message: `ID为 ${taskId} 的任务未找到`
    })
  }
  
  const deletedTask = tasks.splice(taskIndex, 1)[0]
  
  res.json({
    message: '任务删除成功',
    task: deletedTask
  })
})

// 获取任务统计信息
app.get('/api/tasks/stats/summary', (req, res) => {
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    pending: tasks.filter(t => t.status === 'pending').length
  }
  
  stats.completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0
  
  res.json(stats)
})

// 获取学生信息
app.get('/api/student', (req, res) => {
  res.json(studentInfo)
})

// 批量操作任务状态
app.patch('/api/tasks/batch/status', (req, res) => {
  const { taskIds, status } = req.body
  
  if (!taskIds || !Array.isArray(taskIds) || !status) {
    return res.status(400).json({
      error: '参数错误',
      message: '请提供任务ID数组和目标状态'
    })
  }
  
  const updatedTasks = []
  
  taskIds.forEach(id => {
    const taskIndex = tasks.findIndex(t => t.id === parseInt(id))
    if (taskIndex !== -1) {
      tasks[taskIndex].status = status
      updatedTasks.push(tasks[taskIndex])
    }
  })
  
  res.json({
    message: `成功更新 ${updatedTasks.length} 个任务的状态`,
    updatedTasks
  })
})

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error('[Error]', err.stack)
  res.status(500).json({
    error: '服务器内部错误',
    message: '请联系系统管理员'
  })
})

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({
    error: '接口不存在',
    message: `路径 ${req.originalUrl} 未找到`,
    author: '示例用户 - DEMO-001'
  })
})

// 启动服务器
app.listen(PORT, () => {
  console.log('=================================')
  console.log('任务管理系统后端服务已启动')
  console.log(`作者：示例用户 (学号: DEMO-001)`)
  console.log(`班级：演示组`)
  console.log(`服务地址: http://localhost:${PORT}`)
  console.log(`API文档: http://localhost:${PORT}/`)
  console.log('=================================')
})

module.exports = app 
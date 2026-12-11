<!--
  任务管理系统 - 创建/编辑任务页面
  作者：示例用户
  学号：DEMO-001
  班级：演示组
-->

<template>
  <div class="create-task">
    <div class="page-header">
      <h2>{{ isEdit ? '编辑任务' : '创建任务' }}</h2>
      <p>{{ isEdit ? '修改任务信息' : '创建一个新的任务，填写必要的信息并设置任务参数' }}</p>
    </div>

    <el-row :gutter="20">
      <el-col :xs="24" :lg="16">
        <el-card class="form-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>任务信息</span>
              <el-tag :type="isEdit ? 'warning' : 'primary'">
                {{ isEdit ? '编辑模式' : '创建模式' }}
              </el-tag>
            </div>
          </template>
          
          <el-form 
            ref="taskForm" 
            :model="form" 
            :rules="rules" 
            label-width="120px"
            @submit.prevent="handleSubmit"
          >
            <el-form-item label="任务标题" prop="title">
              <el-input 
                v-model="form.title" 
                placeholder="请输入任务标题"
                maxlength="100"
                show-word-limit
              />
            </el-form-item>

            <el-form-item label="任务描述" prop="description">
              <el-input 
                v-model="form.description" 
                type="textarea" 
                placeholder="请详细描述任务内容..."
                :rows="4"
                maxlength="500"
                show-word-limit
              />
            </el-form-item>

            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="任务状态" prop="status">
                  <el-select v-model="form.status" placeholder="选择任务状态" style="width: 100%">
                    <el-option label="待开始" value="pending" />
                    <el-option label="进行中" value="in-progress" />
                    <el-option label="已完成" value="completed" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="优先级" prop="priority">
                  <el-select v-model="form.priority" placeholder="选择优先级" style="width: 100%">
                    <el-option label="高优先级" value="high" />
                    <el-option label="中优先级" value="medium" />
                    <el-option label="低优先级" value="low" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="截止时间" prop="dueDate">
                  <el-date-picker
                    v-model="form.dueDate"
                    type="date"
                    placeholder="选择截止日期"
                    format="YYYY-MM-DD"
                    value-format="YYYY-MM-DD"
                    style="width: 100%"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="任务分类" prop="category">
                  <el-select 
                    v-model="form.category" 
                    placeholder="选择任务分类" 
                    style="width: 100%"
                    allow-create
                    filterable
                  >
                    <el-option label="学习任务" value="学习任务" />
                    <el-option label="工作任务" value="工作任务" />
                    <el-option label="个人事务" value="个人事务" />
                    <el-option label="项目开发" value="项目开发" />
                    <el-option label="环境配置" value="环境配置" />
                    <el-option label="设计任务" value="设计任务" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>

            <el-form-item label="负责人" prop="assignedTo">
              <el-input 
                v-model="form.assignedTo" 
                placeholder="任务负责人"
                readonly
              />
            </el-form-item>

            <el-form-item class="form-actions">
              <el-button @click="handleCancel">取消</el-button>
              <el-button @click="handleReset">重置</el-button>
              <el-button 
                type="primary" 
                @click="handleSubmit"
                :loading="loading"
              >
                {{ isEdit ? '更新任务' : '创建任务' }}
              </el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>

      <el-col :xs="24" :lg="8">
        <el-card class="preview-card" shadow="hover">
          <template #header>
            <span>任务预览</span>
          </template>
          <div class="preview-content">
            <div class="preview-item">
              <span class="label">标题：</span>
              <span class="value">{{ form.title || '未填写' }}</span>
            </div>
            <div class="preview-item">
              <span class="label">状态：</span>
              <el-tag :type="getStatusType(form.status)" size="small">
                {{ getStatusText(form.status) || '未选择' }}
              </el-tag>
            </div>
            <div class="preview-item">
              <span class="label">优先级：</span>
              <el-tag :type="getPriorityType(form.priority)" size="small">
                {{ getPriorityText(form.priority) || '未选择' }}
              </el-tag>
            </div>
            <div class="preview-item">
              <span class="label">截止时间：</span>
              <span class="value">{{ form.dueDate || '未设置' }}</span>
            </div>
            <div class="preview-item">
              <span class="label">分类：</span>
              <span class="value">{{ form.category || '未选择' }}</span>
            </div>
            <div class="preview-item">
              <span class="label">负责人：</span>
              <span class="value">{{ form.assignedTo }}</span>
            </div>
            <div class="preview-item description">
              <span class="label">描述：</span>
              <div class="description-content">
                {{ form.description || '暂无描述' }}
              </div>
            </div>
          </div>
        </el-card>

        <el-card class="tips-card" shadow="hover" style="margin-top: 20px;">
          <template #header>
            <span>操作提示</span>
          </template>
          <div class="tips-content">
            <p><strong>创建任务：</strong></p>
            <ul>
              <li>请确保填写完整的任务信息</li>
              <li>合理设置任务优先级和截止时间</li>
              <li>可以自定义任务分类</li>
            </ul>
            <p><strong>编辑任务：</strong></p>
            <ul>
              <li>修改任务信息会立即保存</li>
              <li>可以更改任务状态和优先级</li>
              <li>注意保持任务信息的准确性</li>
            </ul>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { ref, reactive, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'

export default {
  name: 'CreateTaskView',
  setup() {
    const store = useStore()
    const router = useRouter()
    const route = useRoute()

    const loading = computed(() => store.state.loading)
    const studentInfo = computed(() => store.state.studentInfo)
    
    // 判断是否为编辑模式
    const isEdit = computed(() => !!route.params.id)
    const taskForm = ref(null)

    // 表单数据
    const form = reactive({
      title: '',
      description: '',
      status: 'pending',
      priority: 'medium',
      dueDate: '',
      category: '',
      assignedTo: studentInfo.value.name
    })

    // 表单验证规则
    const rules = {
      title: [
        { required: true, message: '请输入任务标题', trigger: 'blur' },
        { min: 2, max: 100, message: '长度在 2 到 100 个字符', trigger: 'blur' }
      ],
      description: [
        { required: true, message: '请输入任务描述', trigger: 'blur' },
        { min: 10, max: 500, message: '长度在 10 到 500 个字符', trigger: 'blur' }
      ],
      status: [
        { required: true, message: '请选择任务状态', trigger: 'change' }
      ],
      priority: [
        { required: true, message: '请选择优先级', trigger: 'change' }
      ],
      dueDate: [
        { required: true, message: '请选择截止时间', trigger: 'change' }
      ],
      category: [
        { required: true, message: '请选择任务分类', trigger: 'change' }
      ]
    }

    // 如果是编辑模式，加载任务数据
    const loadTaskData = () => {
      if (isEdit.value) {
        const taskId = parseInt(route.params.id)
        const task = store.getters.getTaskById(taskId)
        if (task) {
          Object.assign(form, task)
        } else {
          ElMessage.error('任务不存在')
          router.push('/tasks')
        }
      }
    }

    // 提交表单
    const handleSubmit = async () => {
      try {
        await taskForm.value.validate()
        
        if (isEdit.value) {
          await store.dispatch('updateTask', {
            id: parseInt(route.params.id),
            taskData: { ...form }
          })
          ElMessage.success('任务更新成功')
        } else {
          await store.dispatch('createTask', { ...form })
          ElMessage.success('任务创建成功')
        }
        
        router.push('/tasks')
      } catch (error) {
        console.error('表单验证失败:', error)
      }
    }

    // 取消操作
    const handleCancel = () => {
      router.back()
    }

    // 重置表单
    const handleReset = () => {
      taskForm.value.resetFields()
      if (!isEdit.value) {
        form.assignedTo = studentInfo.value.name
      }
    }

    // 状态类型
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
      return texts[status]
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
      return texts[priority]
    }

    onMounted(() => {
      if (isEdit.value) {
        // 确保数据已加载
        store.dispatch('fetchTasks').then(() => {
          loadTaskData()
        })
      }
    })

    return {
      loading,
      isEdit,
      taskForm,
      form,
      rules,
      handleSubmit,
      handleCancel,
      handleReset,
      getStatusType,
      getStatusText,
      getPriorityType,
      getPriorityText
    }
  }
}
</script>

<style scoped>
.create-task {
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

.form-card, .preview-card, .tips-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.form-actions {
  margin-top: 30px;
  text-align: right;
}

.preview-content {
  padding: 10px 0;
}

.preview-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 15px;
}

.preview-item .label {
  font-weight: bold;
  min-width: 80px;
  color: #606266;
}

.preview-item .value {
  color: #303133;
  flex: 1;
}

.preview-item.description {
  flex-direction: column;
  align-items: flex-start;
}

.description-content {
  margin-top: 5px;
  color: #303133;
  line-height: 1.5;
  word-break: break-word;
}

.tips-content {
  color: #606266;
  font-size: 14px;
  line-height: 1.6;
}

.tips-content ul {
  margin: 10px 0;
  padding-left: 20px;
}

.tips-content li {
  margin-bottom: 5px;
}

@media (max-width: 992px) {
  .create-task {
    padding: 10px;
  }
}
</style> 
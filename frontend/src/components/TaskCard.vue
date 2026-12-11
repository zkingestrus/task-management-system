<!--
  任务管理系统 - 任务卡片组件
  作者：示例用户
  学号：DEMO-001
  班级：演示组
-->

<template>
  <el-card class="task-card" shadow="hover" @click="handleClick">
    <div class="task-header">
      <h4 class="task-title">{{ task.title }}</h4>
      <div class="task-tags">
        <el-tag :type="getStatusType(task.status)" size="small">
          {{ getStatusText(task.status) }}
        </el-tag>
        <el-tag :type="getPriorityType(task.priority)" size="small">
          {{ getPriorityText(task.priority) }}
        </el-tag>
      </div>
    </div>
    
    <div class="task-body">
      <p class="task-description">{{ task.description }}</p>
      <div class="task-meta">
        <span class="meta-item">
          <el-icon><User /></el-icon>
          {{ task.assignedTo }}
        </span>
        <span class="meta-item">
          <el-icon><Calendar /></el-icon>
          {{ task.dueDate }}
        </span>
      </div>
    </div>
    
    <div class="task-footer">
      <div class="task-progress" v-if="task.progress !== undefined">
        <span class="progress-label">进度: {{ task.progress }}%</span>
        <el-progress :percentage="task.progress" :stroke-width="6" />
      </div>
      <div class="task-actions">
        <el-button size="small" @click.stop="$emit('edit', task.id)">
          编辑
        </el-button>
        <el-button size="small" type="danger" @click.stop="$emit('delete', task.id)">
          删除
        </el-button>
      </div>
    </div>
  </el-card>
</template>

<script>
export default {
  name: 'TaskCard',
  props: {
    task: {
      type: Object,
      required: true
    }
  },
  emits: ['click', 'edit', 'delete'],
  setup(props, { emit }) {
    const handleClick = () => {
      emit('click', props.task.id)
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

    return {
      handleClick,
      getStatusType,
      getStatusText,
      getPriorityType,
      getPriorityText
    }
  }
}
</script>

<style scoped>
.task-card {
  margin-bottom: 16px;
  cursor: pointer;
  transition: all 0.3s;
}

.task-card:hover {
  transform: translateY(-2px);
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.task-title {
  margin: 0;
  color: #303133;
  font-size: 16px;
  font-weight: 600;
  flex: 1;
}

.task-tags {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.task-body {
  margin-bottom: 16px;
}

.task-description {
  color: #606266;
  font-size: 14px;
  line-height: 1.5;
  margin: 0 0 12px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.task-meta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #909399;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.task-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.task-progress {
  flex: 1;
  margin-right: 16px;
}

.progress-label {
  font-size: 12px;
  color: #909399;
  margin-bottom: 4px;
  display: block;
}

.task-actions {
  display: flex;
  gap: 8px;
}

@media (max-width: 768px) {
  .task-header {
    flex-direction: column;
    gap: 8px;
  }
  
  .task-tags {
    align-self: flex-start;
  }
  
  .task-footer {
    flex-direction: column;
    gap: 12px;
  }
  
  .task-progress {
    margin-right: 0;
    width: 100%;
  }
}
</style> 
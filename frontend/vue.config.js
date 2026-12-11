/**
 * 任务管理系统 - Vue CLI 配置文件
 * 作者：示例用户
 * 学号：DEMO-001
 * 班级：演示组
 */

const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  
  // 基础路径
  publicPath: process.env.NODE_ENV === 'production' ? './' : '/',
  
  // 输出目录
  outputDir: 'dist',
  
  // 静态资源目录
  assetsDir: 'static',
  
  // 开发服务器配置
  devServer: {
    port: 8080,
    open: true,
    host: 'localhost',
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        secure: false
      }
    }
  },
  
  // 生产环境配置
  productionSourceMap: false,
  
  // 页面配置
  pages: {
    index: {
      entry: 'src/main.js',
      template: 'public/index.html',
      filename: 'index.html',
      title: '任务管理系统 - 示例用户 (DEMO-001)',
      meta: {
        author: '示例用户 - DEMO-001',
        description: '任务管理系统 - 演示组 - Vue.js项目',
        keywords: 'Vue.js, 任务管理, 云计算技术应用, 示例用户, DEMO-001'
      }
    }
  },
  
  // 链式操作配置
  chainWebpack: config => {
    // 设置项目别名
    config.resolve.alias
      .set('@', require('path').resolve(__dirname, 'src'))
      .set('@views', require('path').resolve(__dirname, 'src/views'))
      .set('@components', require('path').resolve(__dirname, 'src/components'))
      .set('@store', require('path').resolve(__dirname, 'src/store'))
      .set('@router', require('path').resolve(__dirname, 'src/router'))
  },
  
  // CSS相关配置
  css: {
    loaderOptions: {
      sass: {
        additionalData: `
          // 作者信息注释
          /* 
           * 任务管理系统样式
           * 作者：示例用户
           * 学号：DEMO-001
           * 班级：演示组
           */
        `
      }
    }
  }
}) 
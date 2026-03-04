const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  devServer: {
    port: 8081, // 这里可以定义前端的端口
  },
  transpileDependencies: true
})

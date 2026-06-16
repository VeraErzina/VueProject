const { defineConfig } = require('@vue/cli-service')
console.log('✅ vue.config.js загружен!')
module.exports = defineConfig({
  transpileDependencies: true,
  /*devServer: {
    proxy: {
      '/api': {
        target: 'https://api.sputnik8.com',  
        changeOrigin: true,                   
        pathRewrite: {
          '^/api': ''                        
        },
        logLevel: 'debug',
        onProxyReq: (proxyReq, req, res) => {
          console.log('🔵 Прокси перенаправляет на:', proxyReq.getHeader('host') + proxyReq.path)
        }                  
      }
    }
  }*/
})

module.exports = {
  apps: [
    {
      name: "remote-file-preview", // PM2 中显示的进程名称
      script: "server.js",         // standalone 模式的启动文件
      cwd: "./",                   // 运行目录，即部署的根目录
      instances: "max",            // 启动最大进程数（根据 CPU 核心数）
      exec_mode: "cluster",        // 集群模式，提高并发性能
      env: {
        NODE_ENV: "production",
        PORT: 3000                 // 运行端口
      }
    }
  ]
};

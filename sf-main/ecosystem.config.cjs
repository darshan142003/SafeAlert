module.exports = {
  apps: [
    {
      name: 'Safealert-Website',
      script: 'node_modules/vite/bin/vite.js',
      args: 'preview --port 3000',
      env: {
        NODE_ENV: 'production'
      }
    }
  ]
};

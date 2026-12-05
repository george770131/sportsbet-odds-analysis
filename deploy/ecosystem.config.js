const path = require("path");
const projectRoot = path.resolve(__dirname, "..");

module.exports = {
  apps: [
    {
      name: "odds-collector",
      cwd: projectRoot,
      script: path.join(projectRoot, ".venv/bin/python"),
      args: "-m radar.collector --interval 120",
      interpreter: "none",
      autorestart: true,
      max_restarts: 50,
      restart_delay: 5000,
      env: {
        PYTHONUNBUFFERED: "1",
      },
    },
    {
      name: "odds-web",
      cwd: projectRoot,
      script: path.join(projectRoot, ".venv/bin/uvicorn"),
      args: "web.app:app --host 127.0.0.1 --port 8501",
      interpreter: "none",
      autorestart: true,
      max_restarts: 50,
      restart_delay: 3000,
      env: {
        PYTHONUNBUFFERED: "1",
      },
    },
    // 注意：自 2026-12-03 起已與 deals-web 整併為「雙站合一（雙雷達整合網）」，
    // 對外統一由 ~/Developer/deals-web/ecosystem.config.js 的 deals-radar-tunnel (Port 3000) 提供服務，
    // 原獨立 odds-tunnel 已正式退場，避免重複建立 Tunnel。
  ],
};

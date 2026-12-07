(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const pingBtn = document.getElementById("ping-btn");
  const clickCountEl = document.getElementById("click-count");
  const envInfoEl = document.getElementById("env-info");
  const loadTimeEl = document.getElementById("load-time");
  const checkboxes = document.querySelectorAll('#checklist input[type="checkbox"]');

  // 1. 主题切换与持久化
  const savedTheme = localStorage.getItem("ztt-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeToggle.textContent = theme === "dark" ? "浅色模式" : "深色模式";
  }

  applyTheme(initialTheme);

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("ztt-theme", next);
    applyTheme(next);
  });

  // 2. 显示当前运行环境与加载时间
  const { protocol, host } = window.location;
  if (protocol === "file:") {
    envInfoEl.textContent = "本地文件预览 (file://)";
  } else if (host.startsWith("localhost") || host.startsWith("127.0.0.1")) {
    envInfoEl.textContent = `本地服务 (${host})`;
  } else {
    envInfoEl.textContent = `服务器 (${host})`;
  }

  loadTimeEl.textContent = new Date().toLocaleString("zh-CN", { hour12: false });

  // 3. 交互计数测试
  let count = 0;
  pingBtn.addEventListener("click", () => {
    count += 1;
    clickCountEl.textContent = String(count);
  });

  // 4. 练习清单勾选状态持久化
  const savedSteps = JSON.parse(localStorage.getItem("ztt-steps") || "{}");
  checkboxes.forEach((box) => {
    const key = box.dataset.step;
    box.checked = Boolean(savedSteps[key]);
    box.addEventListener("change", () => {
      savedSteps[key] = box.checked;
      localStorage.setItem("ztt-steps", JSON.stringify(savedSteps));
    });
  });
})();

document.addEventListener("DOMContentLoaded", () => {
  const output = document.getElementById("output");
  const startBtn = document.getElementById("startBtn");
  const pauseBtn = document.getElementById("pauseBtn");
  let eventSource = null;
  let isPaused = false;

  startBtn.addEventListener("click", () => {
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    output.innerHTML = "";

    // 如果存在之前的连接，先关闭它
    if (eventSource) {
      eventSource.close();
    }

    // 创建新的 EventSource 连接
    eventSource = new EventSource("http://localhost:3000/stream");

    // 监听开始事件
    eventSource.addEventListener("start", (event) => {
      const data = JSON.parse(event.data);
      output.innerHTML += `<p class="status">${data.status}</p>`;
    });

    // 监听消息事件
    eventSource.addEventListener("message", (event) => {
      if (!isPaused) {
        const data = JSON.parse(event.data);
        output.innerHTML += `<p>${data.content}</p>`;
        output.scrollTop = output.scrollHeight;
      }
    });

    // 监听结束事件
    eventSource.addEventListener("end", (event) => {
      console.log('>>end')
      const data = JSON.parse(event.data);
      output.innerHTML += `<p class="status">${data.status}</p>`;
      eventSource.close();
      // 重置按钮状态
      startBtn.disabled = false;
      pauseBtn.disabled = true;
      isPaused = false;
    });

    // 错误处理
    eventSource.onerror = () => {
      output.innerHTML += '<p class="error">连接错误</p>';
      eventSource.close();
      // 重置按钮状态
      startBtn.disabled = false;
      pauseBtn.disabled = true;
      isPaused = false;
    };
  });

  pauseBtn.addEventListener("click", () => {
    isPaused = !isPaused;
    const pauseBtn = document.getElementById("pauseBtn");
    pauseBtn.textContent = isPaused ? "继续" : "暂停";
  });
});

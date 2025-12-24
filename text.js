// 模拟AI响应的数据
const mockResponse = {
  messages: [],
};

// 使用for循环生成100条消息
for (let i = 1; i <= 100; i++) {
  mockResponse.messages.push({
    role: "assistant",
    content: `这是第${i}条消息，用于测试流式输出效果。`,
  });
}

module.exports = mockResponse;

const express = require('express');
const cors = require('cors');
const mockResponse = require('./text.js');
const app = express();
const port = 3100;

app.use(cors());
app.use(express.static('.'));

app.get('/stream', (req, res) => {
    // 设置SSE相关的响应头
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Access-Control-Allow-Origin', '*');

    // 发送一个初始事件
    res.write('event: start\n');
    res.write('data: ' + JSON.stringify({ status: "开始生成响应..." }) + '\n\n');

    let index = 0;
    const interval = setInterval(() => {
        if (index < mockResponse.messages.length) {
            // 发送数据事件，将每个消息对象转换为JSON字符串
            res.write('data: ' + JSON.stringify(mockResponse.messages[index]) + '\n\n');
            index++;
        } else {
            // 发送结束事件
            res.write('event: end\n');
            res.write('data: ' + JSON.stringify({ status: "生成完成" }) + '\n\n');
            clearInterval(interval);
            res.end();
        }
    }, 60);

    // 当客户端断开连接时清理
    req.on('close', () => {
        clearInterval(interval);
        res.end();
    });
});

app.listen(port, () => {
    console.log(`服务器运行在 http://localhost:${port}`);
}); 
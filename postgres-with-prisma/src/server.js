require("dotenv").config();
const express = require("express");
const authorRoutes = require("./routes/authorRoutes");
const bookRoutes = require("./routes/bookRoutes");
// 引入 prom-client 监控库
const promClient = require("prom-client");

const app = express();
app.use(express.json());

// 1. 创建一个自定义的注册表（Registry）
// 用于管理和存放所有的监控指标（Metrics）
const register = new promClient.Registry();

// 2. 采集 Node.js 默认的系统指标
// 包括 CPU 使用率、内存占用、事件循环延迟等，并绑定到上述注册表
promClient.collectDefaultMetrics({ register });

// 3. 定义一个自定义指标：计数器 (Counter)
// 名字为 http_requests_total，用于累计记录 HTTP 请求的总数
const httpRequestsCounter = new promClient.Counter({
    name: "http_requests_total",
    help: "Total number of HTTP requests", // 对该指标的简要描述
    labelNames: ["method", "route", "status"], // 定义标签名，方便后续在 Prometheus 中进行维度过滤（如按状态码查询）
});

// 将这个自定义计数器注册到注册表中
register.registerMetric(httpRequestsCounter);

// 4. 定义中间件，用于追踪所有的 API 请求
app.use((req, res, next) => {
    // 监听响应结束事件，确保在请求处理完成后记录数据
    res.on("finish", () => {
        // 调用计数器的 inc 方法增加计数
        httpRequestsCounter.inc({
            method: req.method,    // 请求方法，如 GET, POST
            route: req.path,      // 请求路径
            status: res.statusCode, // 响应状态码，如 200, 404, 500
        });
    });

    next();
});

// 5. 暴露 /metrics 接口给 Prometheus 服务
// Prometheus 之后会定期访问这个接口来“抓取” (Scrape) 当前的监控数据
app.get("/metrics", async (req, res) => {
    // 设置响应头，告知 Prometheus 数据格式（通常是文本/纯文本）
    res.set("Content-Type", register.contentType);
    // 返回注册表中的所有指标数据（包括默认指标和我们自定义的计数器）
    res.end(await register.metrics());
});

app.use("/api/author", authorRoutes);
app.use("/api/book", bookRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is now running at port ${PORT}`))
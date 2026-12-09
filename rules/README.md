# Custom sing-box Rule-Sets

这两个文件由 sing-box 1.14+ 配置通过 `remote` `rule_set`（`format: "source"`，每 6 小时自动更新）引用，用于在**不改动模板、不重新部署 Worker** 的前提下，跨设备同步临时直连或代理域名：

- `custom-direct.json`：始终直连的域名（在非 Global 模式下优先级高于代理列表，DNS 走本地）。
- `custom-proxy.json`：始终走代理的域名（在非 Direct 模式下生效，DNS 走远程且仅返回 IPv4）。

## 添加域名示例

把占位符 `"domain_regex": ["a^"]` 替换（或在其同级新增字段）为实际域名即可，支持 `domain`、`domain_suffix`、`domain_keyword`、`domain_regex`：

```json
{
  "version": 3,
  "rules": [
    {
      "domain_suffix": [
        "example.com",
        "my-site.org"
      ],
      "domain": [
        "exact.example.net"
      ]
    }
  ]
}
```

> **注意**：这两个文件会被 `dns.rules` 引用，请**只填域名类规则**（不要在这里写 `ip_cidr`，否则 sing-box 1.14 在带 `query_type` 的 DNS 规则中会报错）。

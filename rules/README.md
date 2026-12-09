# Custom sing-box Rule-Sets

本目录中的 4 个规则集由 sing-box 1.14+ 模板通过 `remote` `rule_set`（`format: "source"`，每 6 小时自动更新）引用，用于在**不改动模板、不重新部署 Worker** 的前提下，跨设备同步个人自定义规则：

| 文件 | 路由动作 / 出口 | 当前预置内容 |
|---|---|---|
| `custom-reject.json` | `action: "reject"`（拦截） | 28 条 NOIR 遥测 / 广告上报域名 |
| `custom-direct.json` | `direct`（直连优先，DNS 走本地） | `gamebanana.com` 主站（排除静态资源子域） |
| `custom-proxy.json` | `proxy`（代理，DNS 走远程仅 IPv4） | GameBanana 静态资源（`images.gamebanana.com`、`files.gamebanana.com`、`filecache`） |
| `custom-sg.json` | `新加坡`（固定新加坡，DNS 走远程仅 IPv4） | `ipv64.net` |

## 新增域名示例

在对应文件的 `rules` 数组中新增一项或直接向已有 `domain_suffix` 追加即可（支持 `domain`、`domain_suffix`、`domain_keyword`、`domain_regex`）：

```json
{
  "version": 3,
  "rules": [
    {
      "domain_suffix": [
        "example.com",
        "my-site.org"
      ]
    }
  ]
}
```

> **注意**：`custom-direct.json`、`custom-proxy.json` 和 `custom-sg.json` 会同时被 `dns.rules` 引用，请**只填域名类规则**（不要写 `ip_cidr`，否则 sing-box 1.14 在带 `query_type` 的 DNS 规则中会报错）。若清空某文件，请保留占位项 `{"domain_regex": ["a^"]}`。

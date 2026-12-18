import type { RoutingTemplateConfig, TemplateRecord } from "../types";

export const DEFAULT_TEMPLATE_ID = "acl4ssr-mihomo";

const TEST_URL = "https://www.gstatic.com/generate_204";

const baseGroups = [
  { name: "🚀 节点选择", type: "select", proxies: ["♻️ 自动选择", "🚀 手动切换", "DIRECT"] },
  { name: "♻️ 自动选择", type: "url-test", proxies: ["$all"], url: TEST_URL, interval: 300, tolerance: 50 },
  { name: "🚀 手动切换", type: "select", proxies: ["$all"] },
  { name: "🌏 国外媒体", type: "select", proxies: ["🚀 节点选择", "♻️ 自动选择", "🚀 手动切换", "DIRECT"] },
  { name: "💬 AI 服务", type: "select", proxies: ["🚀 节点选择", "♻️ 自动选择", "🚀 手动切换", "DIRECT"] },
  { name: "Ⓜ️ 微软服务", type: "select", proxies: ["DIRECT", "🚀 节点选择", "♻️ 自动选择"] },
  { name: "🍎 苹果服务", type: "select", proxies: ["DIRECT", "🚀 节点选择", "♻️ 自动选择"] },
  { name: "🎯 全球直连", type: "select", proxies: ["DIRECT", "🚀 节点选择"] },
  { name: "🛑 全球拦截", type: "select", proxies: ["REJECT", "DIRECT"] },
  { name: "🐟 漏网之鱼", type: "select", proxies: ["🚀 节点选择", "DIRECT"] },
];

const defaultDns = {
  enable: true,
  ipv6: false,
  "enhanced-mode": "fake-ip",
  nameserver: ["https://doh.pub/dns-query", "https://dns.alidns.com/dns-query"],
};

function provider(url: string, behavior: "domain" | "ipcidr" | "classical" = "classical") {
  return {
    type: "http",
    behavior,
    ...(url.endsWith(".list") ? { format: "text" } : {}),
    url,
    path: `./ruleset/${url.split("/").pop() || "ruleset"}`,
    interval: 86400,
  };
}

function acl4ssrRaw(name: string) {
  return `https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/${name}.list`;
}

function loyalSoldier(name: string) {
  return `https://cdn.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/${name}.txt`;
}

function blackmatrix(name: string) {
  return `https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/${name}/${name}.yaml`;
}

const mihomoBase: Omit<RoutingTemplateConfig, "ruleProviders" | "rules"> = {
  mixedPort: 7890,
  allowLan: false,
  mode: "rule",
  logLevel: "info",
  dns: defaultDns,
  proxyGroups: baseGroups,
};

export const MIHOMO_BASIC_TEMPLATE: RoutingTemplateConfig = {
  ...mihomoBase,
  ruleProviders: {},
  rules: [
    "DOMAIN-SUFFIX,openai.com,💬 AI 服务",
    "DOMAIN-SUFFIX,chatgpt.com,💬 AI 服务",
    "DOMAIN-SUFFIX,anthropic.com,💬 AI 服务",
    "DOMAIN-SUFFIX,claude.ai,💬 AI 服务",
    "DOMAIN-SUFFIX,netflix.com,🌏 国外媒体",
    "DOMAIN-SUFFIX,youtube.com,🌏 国外媒体",
    "DOMAIN-SUFFIX,googlevideo.com,🌏 国外媒体",
    "GEOIP,CN,🎯 全球直连",
    "MATCH,🐟 漏网之鱼",
  ],
};

export const ACL4SSR_TEMPLATE: RoutingTemplateConfig = {
  ...mihomoBase,
  ruleProviders: {
    LocalAreaNetwork: provider(acl4ssrRaw("LocalAreaNetwork")),
    UnBan: provider(acl4ssrRaw("UnBan")),
    BanAD: provider(acl4ssrRaw("BanAD")),
    BanProgramAD: provider(acl4ssrRaw("BanProgramAD")),
    GoogleCN: provider(acl4ssrRaw("GoogleCN")),
    SteamCN: provider(acl4ssrRaw("Ruleset/SteamCN")),
    Microsoft: provider(acl4ssrRaw("Microsoft")),
    Apple: provider(acl4ssrRaw("Apple")),
    Telegram: provider(acl4ssrRaw("Telegram")),
    OpenAI: provider(blackmatrix("OpenAI")),
    YouTube: provider(acl4ssrRaw("Ruleset/YouTube")),
    Netflix: provider(acl4ssrRaw("Ruleset/Netflix")),
    DisneyPlus: provider(acl4ssrRaw("Ruleset/DisneyPlus")),
    ProxyGFWlist: provider(acl4ssrRaw("ProxyGFWlist")),
    ChinaDomain: provider(acl4ssrRaw("ChinaDomain")),
    ChinaCompanyIp: provider(acl4ssrRaw("ChinaCompanyIp")),
    Download: provider(acl4ssrRaw("Download")),
  },
  rules: [
    "RULE-SET,LocalAreaNetwork,DIRECT",
    "RULE-SET,UnBan,DIRECT",
    "RULE-SET,BanAD,🛑 全球拦截",
    "RULE-SET,BanProgramAD,🛑 全球拦截",
    "RULE-SET,GoogleCN,DIRECT",
    "RULE-SET,SteamCN,DIRECT",
    "RULE-SET,Microsoft,Ⓜ️ 微软服务",
    "RULE-SET,Apple,🍎 苹果服务",
    "RULE-SET,Telegram,🚀 节点选择",
    "RULE-SET,OpenAI,💬 AI 服务",
    "RULE-SET,YouTube,🌏 国外媒体",
    "RULE-SET,Netflix,🌏 国外媒体",
    "RULE-SET,DisneyPlus,🌏 国外媒体",
    "RULE-SET,ProxyGFWlist,🚀 节点选择",
    "RULE-SET,ChinaDomain,DIRECT",
    "RULE-SET,ChinaCompanyIp,DIRECT",
    "RULE-SET,Download,DIRECT",
    "GEOIP,CN,🎯 全球直连",
    "MATCH,🐟 漏网之鱼",
  ],
};

const loyalSoldierProviders = {
  reject: provider(loyalSoldier("reject"), "domain"),
  icloud: provider(loyalSoldier("icloud"), "domain"),
  apple: provider(loyalSoldier("apple"), "domain"),
  google: provider(loyalSoldier("google"), "domain"),
  proxy: provider(loyalSoldier("proxy"), "domain"),
  direct: provider(loyalSoldier("direct"), "domain"),
  private: provider(loyalSoldier("private"), "domain"),
  gfw: provider(loyalSoldier("gfw"), "domain"),
  greatfire: provider(loyalSoldier("greatfire"), "domain"),
  "tld-not-cn": provider(loyalSoldier("tld-not-cn"), "domain"),
  telegramcidr: provider(loyalSoldier("telegramcidr"), "ipcidr"),
  cncidr: provider(loyalSoldier("cncidr"), "ipcidr"),
  lancidr: provider(loyalSoldier("lancidr"), "ipcidr"),
  applications: provider(loyalSoldier("applications"), "classical"),
};

export const LOYALSOLDIER_WHITELIST_TEMPLATE: RoutingTemplateConfig = {
  ...mihomoBase,
  ruleProviders: loyalSoldierProviders,
  rules: [
    "RULE-SET,reject,🛑 全球拦截",
    "RULE-SET,icloud,DIRECT",
    "RULE-SET,apple,DIRECT",
    "RULE-SET,google,🚀 节点选择",
    "RULE-SET,proxy,🚀 节点选择",
    "RULE-SET,direct,DIRECT",
    "RULE-SET,private,DIRECT",
    "RULE-SET,gfw,🚀 节点选择",
    "RULE-SET,greatfire,🚀 节点选择",
    "RULE-SET,tld-not-cn,🚀 节点选择",
    "RULE-SET,telegramcidr,🚀 节点选择",
    "RULE-SET,cncidr,DIRECT",
    "RULE-SET,lancidr,DIRECT",
    "RULE-SET,applications,DIRECT",
    "GEOIP,CN,DIRECT",
    "MATCH,🚀 节点选择",
  ],
};

export const LOYALSOLDIER_BLACKLIST_TEMPLATE: RoutingTemplateConfig = {
  ...LOYALSOLDIER_WHITELIST_TEMPLATE,
  rules: [
    "RULE-SET,reject,🛑 全球拦截",
    "RULE-SET,private,DIRECT",
    "RULE-SET,lancidr,DIRECT",
    "RULE-SET,cncidr,DIRECT",
    "RULE-SET,direct,DIRECT",
    "RULE-SET,applications,DIRECT",
    "RULE-SET,icloud,DIRECT",
    "RULE-SET,apple,DIRECT",
    "RULE-SET,google,🚀 节点选择",
    "RULE-SET,proxy,🚀 节点选择",
    "RULE-SET,gfw,🚀 节点选择",
    "RULE-SET,greatfire,🚀 节点选择",
    "RULE-SET,tld-not-cn,🚀 节点选择",
    "RULE-SET,telegramcidr,🚀 节点选择",
    "GEOIP,CN,DIRECT",
    "MATCH,DIRECT",
  ],
};

export const AI_STREAMING_TEMPLATE: RoutingTemplateConfig = {
  ...mihomoBase,
  ruleProviders: {
    OpenAI: provider(blackmatrix("OpenAI")),
    Claude: provider(blackmatrix("Claude")),
    Gemini: provider(blackmatrix("Gemini")),
    YouTube: provider(blackmatrix("YouTube")),
    Netflix: provider(blackmatrix("Netflix")),
    Disney: provider(blackmatrix("Disney")),
    Spotify: provider(blackmatrix("Spotify")),
    Telegram: provider(blackmatrix("Telegram")),
    GitHub: provider(blackmatrix("GitHub")),
    China: provider(blackmatrix("China")),
  },
  rules: [
    "RULE-SET,OpenAI,💬 AI 服务",
    "RULE-SET,Claude,💬 AI 服务",
    "RULE-SET,Gemini,💬 AI 服务",
    "RULE-SET,YouTube,🌏 国外媒体",
    "RULE-SET,Netflix,🌏 国外媒体",
    "RULE-SET,Disney,🌏 国外媒体",
    "RULE-SET,Spotify,🌏 国外媒体",
    "RULE-SET,Telegram,🚀 节点选择",
    "RULE-SET,GitHub,🚀 节点选择",
    "RULE-SET,China,DIRECT",
    "GEOIP,CN,🎯 全球直连",
    "MATCH,🐟 漏网之鱼",
  ],
};

const labelMap: Record<string, string> = {
  "🚀 节点选择": "节点选择",
  "♻️ 自动选择": "自动选择",
  "🚀 手动切换": "手动切换",
  "🌏 国外媒体": "国外媒体",
  "💬 AI 服务": "AI 服务",
  "Ⓜ️ 微软服务": "微软服务",
  "🍎 苹果服务": "苹果服务",
  "🎯 全球直连": "全球直连",
  "🛑 全球拦截": "全球拦截",
  "🐟 漏网之鱼": "漏网之鱼",
};

function withoutEmojiLabels(input: unknown): unknown {
  if (typeof input === "string") {
    return Object.entries(labelMap).reduce((text, [from, to]) => text.replaceAll(from, to), input);
  }
  if (Array.isArray(input)) return input.map(withoutEmojiLabels);
  if (input && typeof input === "object") {
    return Object.fromEntries(Object.entries(input).map(([key, value]) => [key, withoutEmojiLabels(value)]));
  }
  return input;
}

export const ACL4SSR_NO_EMOJI_TEMPLATE = withoutEmojiLabels(ACL4SSR_TEMPLATE) as RoutingTemplateConfig;

function singBoxRuleSet(tag: string, repo: "sing-geosite" | "sing-geoip", detour = "🚀 节点选择") {
  return {
    tag,
    type: "remote",
    format: "binary",
    url: `https://raw.githubusercontent.com/SagerNet/${repo}/rule-set/${tag}.srs`,
    download_detour: detour,
  };
}

function buildSingBoxTemplate(options: { withTailscale: boolean }): RoutingTemplateConfig {
  const { withTailscale } = options;
  const dnsServers: Array<Record<string, unknown>> = [
    { tag: "dns_direct", type: "https", server: "223.5.5.5" },
    { tag: "dns_proxy", type: "https", server: "1.1.1.1", detour: "🚀 节点选择" },
    { tag: "dns_fakeip", type: "fakeip", inet4_range: "198.18.0.0/15", inet6_range: "fc00::/18" },
  ];
  const dnsRules: Array<Record<string, unknown>> = [];
  if (withTailscale) {
    dnsServers.push({
      tag: "dns_tailscale",
      type: "tailscale",
      endpoint: "ts-ep",
      accept_default_resolvers: false,
    });
    dnsRules.push({
      domain_suffix: ["ts.net"],
      server: "dns_tailscale",
    });
  }
  dnsRules.push(
    { rule_set: ["geosite-private", "geosite-cn"], server: "dns_direct" },
    { query_type: ["A", "AAAA"], server: "dns_fakeip", rewrite_ttl: 1 },
  );

  const routeRules: Array<Record<string, unknown>> = [
    { action: "sniff" },
    { protocol: "dns", action: "hijack-dns" },
    { clash_mode: "direct", outbound: "DIRECT" },
    { clash_mode: "global", outbound: "🚀 节点选择" },
  ];
  if (withTailscale) {
    routeRules.push(
      { inbound: ["ts-ep"], outbound: "DIRECT" },
      { ip_cidr: ["100.64.0.0/10", "fd7a:115c:a1e0::/48"], outbound: "ts-ep" },
      { domain_suffix: ["ts.net"], outbound: "ts-ep" },
    );
  }
  routeRules.push(
    { ip_is_private: true, outbound: "DIRECT" },
    { rule_set: ["geosite-private"], outbound: "DIRECT" },
    { rule_set: ["geosite-openai", "geosite-anthropic", "geosite-google-gemini"], outbound: "💬 AI 服务" },
    { rule_set: ["geosite-youtube", "geosite-netflix", "geosite-disney"], outbound: "🌏 国外媒体" },
    { rule_set: ["geosite-apple"], outbound: "🍎 苹果服务" },
    { rule_set: ["geosite-microsoft"], outbound: "Ⓜ️ 微软服务" },
    { rule_set: ["geosite-cn", "geoip-cn"], outbound: "DIRECT" },
  );

  return {
    log: { level: "info", timestamp: true },
    experimental: {
      cache_file: {
        enabled: true,
        store_fakeip: true,
        store_rdrc: true,
      },
    },
    dns: {
      servers: dnsServers,
      rules: dnsRules,
      final: "dns_proxy",
      independent_cache: true,
    },
    inbounds: [
      {
        type: "tun",
        tag: "tun-in",
        address: ["172.19.0.1/30", "fdfe:dcba:9876::1/126"],
        auto_route: true,
        strict_route: true,
        stack: "mixed",
        platform: {
          http_proxy: {
            enabled: true,
            server: "127.0.0.1",
            server_port: 7890,
          },
        },
      },
      {
        type: "mixed",
        tag: "mixed-in",
        listen: "127.0.0.1",
        listen_port: 7890,
      },
    ],
    ...(withTailscale
      ? {
          endpoints: [
            {
              type: "tailscale",
              tag: "ts-ep",
              state_directory: "tailscale",
              auth_key: "",
              control_url: "https://controlplane.tailscale.com",
              ephemeral: false,
              accept_routes: true,
            },
          ],
        }
      : {}),
    outbounds: [
      {
        type: "selector",
        tag: "🚀 节点选择",
        outbounds: ["♻️ 自动选择", "🇭🇰 香港节点", "🇯🇵 日本节点", "🇸🇬 新加坡节点", "🇺🇸 美国节点", "🚀 手动切换", "DIRECT"],
        default: "♻️ 自动选择",
        interrupt_exist_connections: false,
      },
      {
        type: "urltest",
        tag: "♻️ 自动选择",
        outbounds: ["$all"],
        url: TEST_URL,
        interval: "5m",
        tolerance: 50,
        interrupt_exist_connections: false,
      },
      {
        type: "selector",
        tag: "🚀 手动切换",
        outbounds: ["$all"],
        interrupt_exist_connections: false,
      },
      {
        type: "selector",
        tag: "💬 AI 服务",
        outbounds: ["🚀 节点选择", "🇯🇵 日本节点", "🇸🇬 新加坡节点", "🇺🇸 美国节点", "♻️ 自动选择", "🚀 手动切换"],
        interrupt_exist_connections: false,
      },
      {
        type: "selector",
        tag: "🌏 国外媒体",
        outbounds: ["🚀 节点选择", "🇭🇰 香港节点", "🇯🇵 日本节点", "🇸🇬 新加坡节点", "🇺🇸 美国节点", "♻️ 自动选择", "🚀 手动切换"],
        interrupt_exist_connections: false,
      },
      {
        type: "selector",
        tag: "🍎 苹果服务",
        outbounds: ["DIRECT", "🚀 节点选择", "♻️ 自动选择"],
        default: "DIRECT",
        interrupt_exist_connections: false,
      },
      {
        type: "selector",
        tag: "Ⓜ️ 微软服务",
        outbounds: ["DIRECT", "🚀 节点选择", "♻️ 自动选择"],
        default: "DIRECT",
        interrupt_exist_connections: false,
      },
      {
        type: "urltest",
        tag: "🇭🇰 香港节点",
        filter: "香港|港|HK|Hong Kong|HongKong",
        url: TEST_URL,
        interval: "5m",
        tolerance: 50,
        interrupt_exist_connections: false,
      },
      {
        type: "urltest",
        tag: "🇯🇵 日本节点",
        filter: "日本|东京|東京|大阪|JP|Japan",
        url: TEST_URL,
        interval: "5m",
        tolerance: 50,
        interrupt_exist_connections: false,
      },
      {
        type: "urltest",
        tag: "🇸🇬 新加坡节点",
        filter: "新加坡|狮城|獅城|SG|Singapore",
        url: TEST_URL,
        interval: "5m",
        tolerance: 50,
        interrupt_exist_connections: false,
      },
      {
        type: "urltest",
        tag: "🇺🇸 美国节点",
        filter: "美国|美國|US|USA|United States|洛杉矶|硅谷|圣何塞|西雅图",
        url: TEST_URL,
        interval: "5m",
        tolerance: 50,
        interrupt_exist_connections: false,
      },
      { type: "direct", tag: "DIRECT" },
    ],
    route: {
      default_domain_resolver: "dns_direct",
      auto_detect_interface: true,
      final: "🚀 节点选择",
      rules: routeRules,
      rule_set: [
        singBoxRuleSet("geosite-private", "sing-geosite"),
        singBoxRuleSet("geosite-cn", "sing-geosite"),
        singBoxRuleSet("geoip-cn", "sing-geoip"),
        singBoxRuleSet("geosite-openai", "sing-geosite"),
        singBoxRuleSet("geosite-anthropic", "sing-geosite"),
        singBoxRuleSet("geosite-google-gemini", "sing-geosite"),
        singBoxRuleSet("geosite-youtube", "sing-geosite"),
        singBoxRuleSet("geosite-netflix", "sing-geosite"),
        singBoxRuleSet("geosite-disney", "sing-geosite"),
        singBoxRuleSet("geosite-apple", "sing-geosite"),
        singBoxRuleSet("geosite-microsoft", "sing-geosite"),
      ],
    },
  };
}

export const SING_BOX_MULTI_TEMPLATE = buildSingBoxTemplate({ withTailscale: false });
export const SING_BOX_TAILSCALE_TEMPLATE = buildSingBoxTemplate({ withTailscale: true });

export const BUILTIN_TEMPLATES = [
  { id: "mihomo-basic", name: "Mihomo Basic", target: "mihomo", config: MIHOMO_BASIC_TEMPLATE },
  { id: "acl4ssr-mihomo", name: "ACL4SSR Mihomo", target: "mihomo", config: ACL4SSR_TEMPLATE },
  { id: "acl4ssr-mihomo-no-emoji", name: "ACL4SSR Mihomo 无 Emoji", target: "mihomo", config: ACL4SSR_NO_EMOJI_TEMPLATE },
  { id: "loyalsoldier-whitelist", name: "Loyalsoldier 白名单", target: "mihomo", config: LOYALSOLDIER_WHITELIST_TEMPLATE },
  { id: "loyalsoldier-blacklist", name: "Loyalsoldier 黑名单", target: "mihomo", config: LOYALSOLDIER_BLACKLIST_TEMPLATE },
  { id: "ai-streaming-mihomo", name: "AI + Streaming", target: "mihomo", config: AI_STREAMING_TEMPLATE },
  { id: "sing-box-multi", name: "sing-box 多端通用 (1.12+)", target: "sing-box", config: SING_BOX_MULTI_TEMPLATE },
  { id: "sing-box-tailscale", name: "sing-box 多端 + Tailscale 双向 (1.12+)", target: "sing-box", config: SING_BOX_TAILSCALE_TEMPLATE },
] satisfies Array<Pick<TemplateRecord, "id" | "name" | "target" | "config">>;

export const BUILTIN_TEMPLATE_IDS = new Set(BUILTIN_TEMPLATES.map((template) => template.id));
export const DEFAULT_TEMPLATE_CONFIG = ACL4SSR_TEMPLATE;

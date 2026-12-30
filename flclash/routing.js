// 分流、DNS 与域名嗅探覆写；节点和订阅保留在客户端本地。
const dnsPlan = {
  "enable": true,
  "ipv6": false,
  "enhanced-mode": "redir-host",
  "respect-rules": false,
  "default-nameserver": [
    "119.29.29.29",
    "223.5.5.5"
  ],
  "proxy-server-nameserver": [
    "https://doh.pub/dns-query",
    "https://dns.alidns.com/dns-query"
  ],
  "direct-nameserver": [
    "https://doh.pub/dns-query",
    "https://dns.alidns.com/dns-query"
  ],
  "direct-nameserver-follow-policy": false,
  "nameserver-policy": {
    "rule-set:rules-01": [
      "https://doh.pub/dns-query",
      "https://dns.alidns.com/dns-query"
    ],
    "rule-set:rules-02": [
      "8.8.8.8#PROXY"
    ],
    "rule-set:rules-03": [
      "8.8.8.8#PROXY"
    ],
    "rule-set:rules-04": [
      "8.8.8.8#PROXY"
    ],
    "rule-set:rules-05": [
      "8.8.8.8#PROXY"
    ],
    "rule-set:rules-06": [
      "8.8.8.8#PROXY"
    ],
    "rule-set:rules-07": [
      "8.8.8.8#PROXY"
    ],
    "rule-set:rules-08": [
      "https://doh.pub/dns-query",
      "https://dns.alidns.com/dns-query"
    ],
    "rule-set:rules-09": [
      "8.8.8.8#PROXY"
    ],
    "rule-set:rules-10": [
      "8.8.8.8#PROXY"
    ],
    "rule-set:rules-11": [
      "8.8.8.8#PROXY"
    ],
    "rule-set:rules-12": [
      "https://doh.pub/dns-query",
      "https://dns.alidns.com/dns-query"
    ],
    "rule-set:rules-13": [
      "https://doh.pub/dns-query",
      "https://dns.alidns.com/dns-query"
    ],
    "rule-set:rules-14": [
      "https://doh.pub/dns-query",
      "https://dns.alidns.com/dns-query"
    ]
  },
  "nameserver": [
    "8.8.8.8#PROXY"
  ]
};
const routingPlan = {
  "rule-providers": {
    "rules-01": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-01.08aa9826f4ddb16ce643de115398e734bdbcb24cca08c75e064932dd86dfd51c.list",
      "path": "./flclash/rulesets/rules-01.08aa9826f4ddb16ce643de115398e734bdbcb24cca08c75e064932dd86dfd51c.list",
      "interval": 604800
    },
    "rules-02": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-02.2e74ee67df8ed6b746440caf7c62d1d46e32f34ef493d2527435471607fdf2a4.list",
      "path": "./flclash/rulesets/rules-02.2e74ee67df8ed6b746440caf7c62d1d46e32f34ef493d2527435471607fdf2a4.list",
      "interval": 604800
    },
    "rules-03": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-03.88b73f9452303e5091dbe2de309646a39207355e978d46b109bfa55f9e5025e9.list",
      "path": "./flclash/rulesets/rules-03.88b73f9452303e5091dbe2de309646a39207355e978d46b109bfa55f9e5025e9.list",
      "interval": 604800
    },
    "rules-04": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-04.1830d28d3dd8a36133208f38539a6162a6e6d145c35a6fa5cd2e7d2a1c18a512.list",
      "path": "./flclash/rulesets/rules-04.1830d28d3dd8a36133208f38539a6162a6e6d145c35a6fa5cd2e7d2a1c18a512.list",
      "interval": 604800
    },
    "rules-05": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-05.9cd75a209fab3e5d74e6ce6342fbe99978c2878fb71cd3fc8faf1aed762ff07f.list",
      "path": "./flclash/rulesets/rules-05.9cd75a209fab3e5d74e6ce6342fbe99978c2878fb71cd3fc8faf1aed762ff07f.list",
      "interval": 604800
    },
    "rules-06": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-06.78193acbfc12f2634c6d5e4428a9cb42809a2096d7b572ec2556a8dc7f90892d.list",
      "path": "./flclash/rulesets/rules-06.78193acbfc12f2634c6d5e4428a9cb42809a2096d7b572ec2556a8dc7f90892d.list",
      "interval": 604800
    },
    "rules-07": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-07.37f15a7c62d22b40807aec0f0c689ce9fcbb829201121d10e69c69cab3ebe2ff.list",
      "path": "./flclash/rulesets/rules-07.37f15a7c62d22b40807aec0f0c689ce9fcbb829201121d10e69c69cab3ebe2ff.list",
      "interval": 604800
    },
    "rules-08": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-08.b5d960a722a95be40b82872e313be1a735f8d30680191a55eb08310563f3bcb1.list",
      "path": "./flclash/rulesets/rules-08.b5d960a722a95be40b82872e313be1a735f8d30680191a55eb08310563f3bcb1.list",
      "interval": 604800
    },
    "rules-09": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-09.6cd57af22a88d607a312e5e3c2798577831fa7cc055b5582041187f0c978a4a5.list",
      "path": "./flclash/rulesets/rules-09.6cd57af22a88d607a312e5e3c2798577831fa7cc055b5582041187f0c978a4a5.list",
      "interval": 604800
    },
    "rules-10": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-10.244b65064fac88d5c97337230f5994f70341c773820f1af73a427f7f548b3e7b.list",
      "path": "./flclash/rulesets/rules-10.244b65064fac88d5c97337230f5994f70341c773820f1af73a427f7f548b3e7b.list",
      "interval": 604800
    },
    "rules-11": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/Loyalsoldier/surge-rules/53b9cf5400a80483e010814a989be71b446ba407/ruleset/proxy.txt",
      "path": "./flclash/upstream/48f9cf98582f16c3d6cff47d22f783f4a7fb25f805302ce1d802fdb90fd2276a.list",
      "interval": 604800
    },
    "rules-12": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-12.f1a2bbc16d5fcaac3ce3bef763890fba78e5372590fa05cf805275f7ccaebe74.list",
      "path": "./flclash/rulesets/rules-12.f1a2bbc16d5fcaac3ce3bef763890fba78e5372590fa05cf805275f7ccaebe74.list",
      "interval": 604800
    },
    "rules-13": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-13.22246591f709db94aba482a6cfde2c313ed8df5932658921bbf38c04f6656a31.list",
      "path": "./flclash/rulesets/rules-13.22246591f709db94aba482a6cfde2c313ed8df5932658921bbf38c04f6656a31.list",
      "interval": 604800
    },
    "rules-14": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/Loyalsoldier/surge-rules/53b9cf5400a80483e010814a989be71b446ba407/ruleset/direct.txt",
      "path": "./flclash/upstream/532052d2ac65f5baa851c329314ab463aae7b78732e2870889b4d7fba7d06777.list",
      "interval": 604800
    },
    "rules-15": {
      "type": "http",
      "behavior": "ipcidr",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-15.2d06d9a663dc22621e26cac86f985ef42a05c7d5cd78e39edb361cefcdd81511.list",
      "path": "./flclash/rulesets/rules-15.2d06d9a663dc22621e26cac86f985ef42a05c7d5cd78e39edb361cefcdd81511.list",
      "interval": 604800
    },
    "rules-16": {
      "type": "http",
      "behavior": "ipcidr",
      "format": "text",
      "url": "https://raw.githubusercontent.com/Loyalsoldier/geoip/59a496cc9dccc27246a0642106218d0defd6a7fe/text/cn.txt",
      "path": "./flclash/upstream/a0fc58b66956ab7b137cf983345479b6da5baea1db337e0a450fbcedbf9acd5a.list",
      "interval": 604800
    },
    "rules-17": {
      "type": "http",
      "behavior": "ipcidr",
      "format": "text",
      "url": "https://raw.githubusercontent.com/Loyalsoldier/geoip/59a496cc9dccc27246a0642106218d0defd6a7fe/text/private.txt",
      "path": "./flclash/upstream/7b557f4d5c6981f9abfd792a0f8d77f80177241ea3f242e7c4c633b6f4420bd3.list",
      "interval": 604800
    }
  },
  "rules": [
    "RULE-SET,rules-01,DIRECT",
    "RULE-SET,rules-02,PROXY",
    "RULE-SET,rules-03,PROXY",
    "RULE-SET,rules-04,PROXY",
    "RULE-SET,rules-05,PROXY",
    "RULE-SET,rules-06,PROXY",
    "RULE-SET,rules-07,PROXY",
    "RULE-SET,rules-08,DIRECT",
    "RULE-SET,rules-09,PROXY",
    "RULE-SET,rules-10,PROXY",
    "RULE-SET,rules-11,PROXY",
    "RULE-SET,rules-12,DIRECT",
    "RULE-SET,rules-13,DIRECT",
    "RULE-SET,rules-14,DIRECT",
    "RULE-SET,rules-15,DIRECT",
    "RULE-SET,rules-16,DIRECT",
    "RULE-SET,rules-17,DIRECT",
    "MATCH,PROXY"
  ]
};
function main(config) {
  const sniffPlan = {
  "enable": true,
  "force-dns-mapping": true,
  "parse-pure-ip": true,
  "override-destination": true,
  "sniff": {
    "HTTP": {
      "ports": [
        80,
        "8080-8880"
      ]
    },
    "TLS": {
      "ports": [
        443,
        8443
      ]
    },
    "QUIC": {
      "ports": [
        443,
        8443
      ]
    }
  }
};
  // 保留客户端明确设置的跳过列表，固定嗅探开关与协议端口按配置应用。
  config.sniffer = Object.assign({}, config.sniffer || {}, sniffPlan);
  const nodes = Array.isArray(config.proxies) ? config.proxies : [];
  const sources = config["proxy-providers"] || {};
  const names = nodes.map(function (node) { return node.name; });
  if (!names.length && !Object.keys(sources).length) {
    throw new Error("请先导入自己的节点或订阅");
  }
  if (names.some(function (name) {
    return !name || ["PROXY", "DIRECT", "REJECT", "GLOBAL"].indexOf(name) >= 0;
  })) throw new Error("节点名与保留策略名冲突");
  // 链式出站可能引用将被替换的旧策略组，不能静默破坏它。
  nodes.forEach(function (node) {
    if (node["dialer-proxy"]) throw new Error("链式代理需单独适配");
  });
  Object.keys(sources).forEach(function (name) {
    const source = sources[name];
    if ((source.override || {})["dialer-proxy"])
      throw new Error("链式订阅需单独适配");
  });
  config["proxy-groups"] = [{
    name: "PROXY", type: "select", proxies: ["REJECT"].concat(names),
    use: Object.keys(sources)
  }];
  config["rule-providers"] = routingPlan["rule-providers"];
  config.rules = routingPlan.rules;
  config.mode = "rule";
  // DNS 与流量使用同一套规则，替换客户端原有的按域名或回退选择上游。
  const dns = Object.assign({}, config.dns || {});
  ["fallback", "fallback-filter"].forEach(function (key) { delete dns[key]; });
  config.dns = Object.assign(dns, dnsPlan);
  return config;
}

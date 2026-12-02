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
      "8.8.8.8#PROXY"
    ],
    "rule-set:rules-09": [
      "https://doh.pub/dns-query",
      "https://dns.alidns.com/dns-query"
    ],
    "rule-set:rules-10": [
      "https://doh.pub/dns-query",
      "https://dns.alidns.com/dns-query"
    ],
    "rule-set:rules-11": [
      "https://doh.pub/dns-query",
      "https://dns.alidns.com/dns-query"
    ],
    "rule-set:rules-12": [
      "8.8.8.8#PROXY"
    ],
    "rule-set:rules-13": [
      "8.8.8.8#PROXY"
    ],
    "rule-set:rules-14": [
      "8.8.8.8#PROXY"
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
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-01.b7bf8b240188440a503f00551056fdd23c4e33c26044229bf9f0a803d16dde79.list",
      "path": "./flclash/rulesets/rules-01.b7bf8b240188440a503f00551056fdd23c4e33c26044229bf9f0a803d16dde79.list",
      "interval": 604800
    },
    "rules-02": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-02.37f15a7c62d22b40807aec0f0c689ce9fcbb829201121d10e69c69cab3ebe2ff.list",
      "path": "./flclash/rulesets/rules-02.37f15a7c62d22b40807aec0f0c689ce9fcbb829201121d10e69c69cab3ebe2ff.list",
      "interval": 604800
    },
    "rules-03": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-03.0698986323f3302f32c48db64a05a5ad1ce5905390350d588d066303285bc88f.list",
      "path": "./flclash/rulesets/rules-03.0698986323f3302f32c48db64a05a5ad1ce5905390350d588d066303285bc88f.list",
      "interval": 604800
    },
    "rules-04": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-04.88b73f9452303e5091dbe2de309646a39207355e978d46b109bfa55f9e5025e9.list",
      "path": "./flclash/rulesets/rules-04.88b73f9452303e5091dbe2de309646a39207355e978d46b109bfa55f9e5025e9.list",
      "interval": 604800
    },
    "rules-05": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-05.089d1605a4d269c4681ee2d21d7a239ed6e0975b198c2ce12fb0f42bb8a9111b.list",
      "path": "./flclash/rulesets/rules-05.089d1605a4d269c4681ee2d21d7a239ed6e0975b198c2ce12fb0f42bb8a9111b.list",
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
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-07.266bbba67082ec7ec262879ff25336a26d95d21c50a70bbc0f66c3d9e1c2e2f6.list",
      "path": "./flclash/rulesets/rules-07.266bbba67082ec7ec262879ff25336a26d95d21c50a70bbc0f66c3d9e1c2e2f6.list",
      "interval": 604800
    },
    "rules-08": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-08.d2da642fad34b8eebd81879fbbacbb89e13881a59f2614e2515994d79b545d30.list",
      "path": "./flclash/rulesets/rules-08.d2da642fad34b8eebd81879fbbacbb89e13881a59f2614e2515994d79b545d30.list",
      "interval": 604800
    },
    "rules-09": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-09.c33f4db04f07bd648832e30d6a82f0f9f83f729a4b2b4c6b2354cf0e3b44bd05.list",
      "path": "./flclash/rulesets/rules-09.c33f4db04f07bd648832e30d6a82f0f9f83f729a4b2b4c6b2354cf0e3b44bd05.list",
      "interval": 604800
    },
    "rules-10": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-10.498afc00cd597da08db7fd1b20eea4db7dbe263b3ebec36a75d7388e1a30534a.list",
      "path": "./flclash/rulesets/rules-10.498afc00cd597da08db7fd1b20eea4db7dbe263b3ebec36a75d7388e1a30534a.list",
      "interval": 604800
    },
    "rules-11": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/Loyalsoldier/surge-rules/0d7bed3219859cb0ee73f802b215f9cc791a546d/ruleset/direct.txt",
      "path": "./flclash/upstream/63c17bfe0041badac8023f925c1314c3cc3f627e915ebfb10d9fdf570c038b34.list",
      "interval": 604800
    },
    "rules-12": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-12.9d865dca24cbf3b5a656c72ebfc6c0f109a364e65c1c39627656228aaec4d58a.list",
      "path": "./flclash/rulesets/rules-12.9d865dca24cbf3b5a656c72ebfc6c0f109a364e65c1c39627656228aaec4d58a.list",
      "interval": 604800
    },
    "rules-13": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-13.d1d370b6499309a165d1b4027aa64d22b31219462b83049bd5ed5321e7e67901.list",
      "path": "./flclash/rulesets/rules-13.d1d370b6499309a165d1b4027aa64d22b31219462b83049bd5ed5321e7e67901.list",
      "interval": 604800
    },
    "rules-14": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/Loyalsoldier/surge-rules/0d7bed3219859cb0ee73f802b215f9cc791a546d/ruleset/proxy.txt",
      "path": "./flclash/upstream/cc5e72922d6036308067d64863a6937461e725e6585f764257398b1cdb00753a.list",
      "interval": 604800
    },
    "rules-15": {
      "type": "http",
      "behavior": "ipcidr",
      "format": "text",
      "url": "https://raw.githubusercontent.com/Loyalsoldier/geoip/360904642cb991b4b8fa8740cee1320fd2110c72/text/cn.txt",
      "path": "./flclash/upstream/c34de7d3d6a25cd4836c52fe8e89740a7eba75a555db1d53584e4026dc9dd615.list",
      "interval": 604800
    },
    "rules-16": {
      "type": "http",
      "behavior": "ipcidr",
      "format": "text",
      "url": "https://raw.githubusercontent.com/Loyalsoldier/geoip/360904642cb991b4b8fa8740cee1320fd2110c72/text/private.txt",
      "path": "./flclash/upstream/74babb1d5fcea8ae12e29bcca34f4acb2602d3ab3dcf5e16f65f862e9f9c4b0f.list",
      "interval": 604800
    },
    "rules-17": {
      "type": "http",
      "behavior": "ipcidr",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-17.f48523f6eeadb8484099a4298c626af46adaaee7998767b566511a7d6381a789.list",
      "path": "./flclash/rulesets/rules-17.f48523f6eeadb8484099a4298c626af46adaaee7998767b566511a7d6381a789.list",
      "interval": 604800
    },
    "rules-18": {
      "type": "http",
      "behavior": "ipcidr",
      "format": "text",
      "url": "https://raw.githubusercontent.com/Loyalsoldier/geoip/360904642cb991b4b8fa8740cee1320fd2110c72/text/hk.txt",
      "path": "./flclash/upstream/a5ab251a800b61df5b90c41deba114b777761f344e14384234b1b391c1fbf67d.list",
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
    "RULE-SET,rules-08,PROXY",
    "RULE-SET,rules-09,DIRECT",
    "RULE-SET,rules-10,DIRECT",
    "RULE-SET,rules-11,DIRECT",
    "RULE-SET,rules-12,PROXY",
    "RULE-SET,rules-13,PROXY",
    "RULE-SET,rules-14,PROXY",
    "RULE-SET,rules-15,DIRECT",
    "RULE-SET,rules-16,DIRECT",
    "RULE-SET,rules-17,PROXY",
    "RULE-SET,rules-18,PROXY",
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

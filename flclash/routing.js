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
      "https://doh.pub/dns-query",
      "https://dns.alidns.com/dns-query"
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
      "8.8.8.8#PROXY"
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
      "https://doh.pub/dns-query",
      "https://dns.alidns.com/dns-query"
    ],
    "rule-set:rules-13": [
      "8.8.8.8#PROXY"
    ],
    "rule-set:rules-14": [
      "8.8.8.8#PROXY"
    ],
    "rule-set:rules-15": [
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
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-01.c1614a5a8686fcaf7714d6733eef95189bc05f97b72038b83115c10dd4fb03cf.list",
      "path": "./flclash/rulesets/rules-01.c1614a5a8686fcaf7714d6733eef95189bc05f97b72038b83115c10dd4fb03cf.list",
      "interval": 604800
    },
    "rules-02": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-02.fa603bd8dc38b9f0cef5bb641a2cb799aef4de24a8fc78e2d6190af89da0a32e.list",
      "path": "./flclash/rulesets/rules-02.fa603bd8dc38b9f0cef5bb641a2cb799aef4de24a8fc78e2d6190af89da0a32e.list",
      "interval": 604800
    },
    "rules-03": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-03.37f15a7c62d22b40807aec0f0c689ce9fcbb829201121d10e69c69cab3ebe2ff.list",
      "path": "./flclash/rulesets/rules-03.37f15a7c62d22b40807aec0f0c689ce9fcbb829201121d10e69c69cab3ebe2ff.list",
      "interval": 604800
    },
    "rules-04": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-04.628a67fe9ba91ff54ad0f29295d0e78309539c310b2b625de6802cb64b0b3f60.list",
      "path": "./flclash/rulesets/rules-04.628a67fe9ba91ff54ad0f29295d0e78309539c310b2b625de6802cb64b0b3f60.list",
      "interval": 604800
    },
    "rules-05": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-05.88b73f9452303e5091dbe2de309646a39207355e978d46b109bfa55f9e5025e9.list",
      "path": "./flclash/rulesets/rules-05.88b73f9452303e5091dbe2de309646a39207355e978d46b109bfa55f9e5025e9.list",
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
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-07.5686c095e4c845e90eea1835bd5b556c403133bc3e8d4ddce82a24088331101e.list",
      "path": "./flclash/rulesets/rules-07.5686c095e4c845e90eea1835bd5b556c403133bc3e8d4ddce82a24088331101e.list",
      "interval": 604800
    },
    "rules-08": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-08.9cd75a209fab3e5d74e6ce6342fbe99978c2878fb71cd3fc8faf1aed762ff07f.list",
      "path": "./flclash/rulesets/rules-08.9cd75a209fab3e5d74e6ce6342fbe99978c2878fb71cd3fc8faf1aed762ff07f.list",
      "interval": 604800
    },
    "rules-09": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-09.49c596764905865671431b9e55ee82c4ca2b46a2992f37f19c52a5b67b95cbe6.list",
      "path": "./flclash/rulesets/rules-09.49c596764905865671431b9e55ee82c4ca2b46a2992f37f19c52a5b67b95cbe6.list",
      "interval": 604800
    },
    "rules-10": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-10.bfe7a015f881ef01294706b99b5e02c3086af64c6730fdf68b1b58870270545d.list",
      "path": "./flclash/rulesets/rules-10.bfe7a015f881ef01294706b99b5e02c3086af64c6730fdf68b1b58870270545d.list",
      "interval": 604800
    },
    "rules-11": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-11.6f3f8d817f035b7c845f4c2c9783a58694ec34033e3952165eb8d0c8fe952e79.list",
      "path": "./flclash/rulesets/rules-11.6f3f8d817f035b7c845f4c2c9783a58694ec34033e3952165eb8d0c8fe952e79.list",
      "interval": 604800
    },
    "rules-12": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/Loyalsoldier/surge-rules/1a3557f4f13799c7163dea7f60439654262b2b04/ruleset/direct.txt",
      "path": "./flclash/upstream/d7e7002e9a277baf26eefa924d8d22459666fd19dc8a0a2c847cecba8c0f284d.list",
      "interval": 604800
    },
    "rules-13": {
      "type": "http",
      "behavior": "domain",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-13.4f56258f6622e0dc96b04bd4a28de20a72bd4973ce2e92e6bc38007a558fbcc1.list",
      "path": "./flclash/rulesets/rules-13.4f56258f6622e0dc96b04bd4a28de20a72bd4973ce2e92e6bc38007a558fbcc1.list",
      "interval": 604800
    },
    "rules-14": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-14.1026bb79596a3e6aa63ac6735e692990b1391bf03a726c3ed55a296da5f6eb88.list",
      "path": "./flclash/rulesets/rules-14.1026bb79596a3e6aa63ac6735e692990b1391bf03a726c3ed55a296da5f6eb88.list",
      "interval": 604800
    },
    "rules-15": {
      "type": "http",
      "behavior": "classical",
      "format": "text",
      "url": "https://raw.githubusercontent.com/Loyalsoldier/surge-rules/1a3557f4f13799c7163dea7f60439654262b2b04/ruleset/proxy.txt",
      "path": "./flclash/upstream/6c3d877b818b269472eb1c9a0be48158268c5e3e22867d68ed5271245bc1f2bf.list",
      "interval": 604800
    },
    "rules-16": {
      "type": "http",
      "behavior": "ipcidr",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-16.2d06d9a663dc22621e26cac86f985ef42a05c7d5cd78e39edb361cefcdd81511.list",
      "path": "./flclash/rulesets/rules-16.2d06d9a663dc22621e26cac86f985ef42a05c7d5cd78e39edb361cefcdd81511.list",
      "interval": 604800
    },
    "rules-17": {
      "type": "http",
      "behavior": "ipcidr",
      "format": "text",
      "url": "https://raw.githubusercontent.com/Loyalsoldier/geoip/8ab0c3ed11e36face92230aebb10ef45c22c7df7/text/cn.txt",
      "path": "./flclash/upstream/9a0e3fffb5436fe9e0cfebeaaffb5a175297edfccd3a622f0e0d7890f58f4fe3.list",
      "interval": 604800
    },
    "rules-18": {
      "type": "http",
      "behavior": "ipcidr",
      "format": "text",
      "url": "https://raw.githubusercontent.com/Loyalsoldier/geoip/8ab0c3ed11e36face92230aebb10ef45c22c7df7/text/private.txt",
      "path": "./flclash/upstream/54b70086c1510df6dea1e58df8c98d52fe05ec3dc1794d78706ded10cd1cbc3a.list",
      "interval": 604800
    },
    "rules-19": {
      "type": "http",
      "behavior": "ipcidr",
      "format": "text",
      "url": "https://raw.githubusercontent.com/mofanxt/shadowrocket-rules/refs/heads/main/flclash/rulesets/rules-19.f48523f6eeadb8484099a4298c626af46adaaee7998767b566511a7d6381a789.list",
      "path": "./flclash/rulesets/rules-19.f48523f6eeadb8484099a4298c626af46adaaee7998767b566511a7d6381a789.list",
      "interval": 604800
    },
    "rules-20": {
      "type": "http",
      "behavior": "ipcidr",
      "format": "text",
      "url": "https://raw.githubusercontent.com/Loyalsoldier/geoip/8ab0c3ed11e36face92230aebb10ef45c22c7df7/text/hk.txt",
      "path": "./flclash/upstream/6663a77cc0e053116f2a15f4d63cd59664c15f8b332dc9556aa19aaf4d13218b.list",
      "interval": 604800
    }
  },
  "rules": [
    "RULE-SET,rules-01,DIRECT",
    "RULE-SET,rules-02,DIRECT",
    "RULE-SET,rules-03,PROXY",
    "RULE-SET,rules-04,PROXY",
    "RULE-SET,rules-05,PROXY",
    "RULE-SET,rules-06,PROXY",
    "RULE-SET,rules-07,PROXY",
    "RULE-SET,rules-08,PROXY",
    "RULE-SET,rules-09,PROXY",
    "RULE-SET,rules-10,DIRECT",
    "RULE-SET,rules-11,DIRECT",
    "RULE-SET,rules-12,DIRECT",
    "RULE-SET,rules-13,PROXY",
    "RULE-SET,rules-14,PROXY",
    "RULE-SET,rules-15,PROXY",
    "RULE-SET,rules-16,DIRECT",
    "RULE-SET,rules-17,DIRECT",
    "RULE-SET,rules-18,DIRECT",
    "RULE-SET,rules-19,PROXY",
    "RULE-SET,rules-20,PROXY",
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

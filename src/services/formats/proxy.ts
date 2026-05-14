import type { Node, User } from "../../db/schema";

export interface ProxyConfig {
  name: string;
  protocol: "hysteria2" | "trojan";
  server: string;
  port: number;
  password: string;
  sni: string;
  insecure: boolean;
  certFingerprint?: string;
}

export function buildProxyConfig(node: Node, user: User): ProxyConfig {
  // External nodes carry their own credentials on the node row — every user
  // assigned to that node shares them, since the upstream TunPilot doesn't
  // know about per-user accounts on our side.
  const useExternal = node.external === 1;
  const credUser = useExternal ? (node.external_username ?? "") : user.name;
  const credPass = useExternal ? (node.external_password ?? "") : user.password;

  const config: ProxyConfig = {
    name: node.name,
    protocol: node.protocol === "trojan" ? "trojan" : "hysteria2",
    server: node.host,
    port: node.port,
    password: node.protocol === "hysteria2"
      ? `${credUser}:${credPass}`
      : credPass,
    sni: node.sni || node.host,
    insecure: node.insecure === 1,
  };

  if (node.cert_fingerprint && node.protocol === "trojan") {
    config.certFingerprint = node.cert_fingerprint;
  }

  return config;
}

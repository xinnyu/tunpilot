export interface User {
  id: string
  name: string
  quota_bytes: number
  used_bytes: number
  expires_at: string | null
  max_devices: number
  enabled: number
  created_at: string
}

export interface Node {
  id: string
  name: string
  host: string
  port: number
  protocol: string
  enabled: number
  external?: number
  external_username?: string | null
  external_password?: string | null
  sni?: string | null
  insecure?: number
  created_at: string
}

export interface Subscription {
  id: string
  user_id: string
  token: string
  format: string
  created_at: string
}

export interface NodeHealth {
  id: string
  name: string
  status: "online" | "offline" | "degraded" | "disabled" | "external" | "unknown" | string
}

export interface HealthResponse {
  nodes: NodeHealth[]
}

export interface InfoResponse {
  base_url: string
}

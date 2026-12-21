import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  agentRules: false,
  devIndicators: false,
  experimental: { cpus: 4, agentUpgrade: false },
}

export default nextConfig

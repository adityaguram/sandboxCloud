

import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Terminal,
  Shield,
  Zap,
  Layers,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  ArrowRight,
} from 'lucide-react'
import { HeroChamber } from '../components/hero/HeroChamber'
import { InteractiveSimulator } from '../components/demo/InteractiveSimulator'
import { useAuthStore } from '../store/auth'

export function Landing() {
  const navigate = useNavigate()
  const { user, loginAsDemo } = useAuthStore()
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null)

  const handleOpenFleet = () => {
    if (!user) loginAsDemo()
    navigate('/dashboard')
  }

  const copyCommand = (id: string, cmd: string) => {
    navigator.clipboard.writeText(cmd)
    setCopiedCmd(id)
    setTimeout(() => setCopiedCmd(null), 2000)
  }

  const containmentLayers = [
    {
      level: 'L4',
      title: 'Untrusted Agent Runtime',
      detail: 'Python 3.11 / Node.js loop · unprivileged uid 1000 · zero sudo',
      badge: 'ISOLATED',
      highlight: false,
    },
    {
      level: 'L3',
      title: 'Dedicated Guest Kernel',
      detail: 'Custom Linux 5.10 · cgroups v2 (512MB RAM ceiling, 2 vCPUs)',
      badge: 'CGROUPS V2',
      highlight: false,
    },
    {
      level: 'L2',
      title: 'Jailer & Seccomp-BPF',
      detail: 'chroot jail · pivot_root · drops 270+ kernel syscalls',
      badge: 'SECCOMP-BPF',
      highlight: false,
    },
    {
      level: 'L1',
      title: 'Host KVM Hypervisor',
      detail: 'Hardware virtualization (Intel VT-x / AMD-V) · vsock:cid 3:1024',
      badge: 'HOST PROTECTED',
      highlight: true,
    },
  ]

  return (
    <div className="min-h-screen bg-bg-base text-ink-primary font-sans">
      {/* Clean Sticky Header */}
      <header
        role="banner"
        className="border-b border-rule-frame/70 bg-surface-bulkhead/85 backdrop-blur-md sticky top-0 z-40"
      >
        <nav
          aria-label="Main Navigation"
          className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2.5 text-ink-primary focus:outline-none focus:ring-2 focus:ring-white/40 rounded-lg"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                <Terminal className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-base tracking-tight leading-none text-ink-primary">
                  Cloud Sandbox
                </span>
                <span className="font-mono text-[11px] text-ink-muted uppercase tracking-wider mt-0.5">
                  Firecracker microVM Isolation
                </span>
              </div>
            </Link>

            <span className="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 ml-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              System operational
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href="#architecture-proof"
              className="hidden sm:inline-flex text-sm font-medium text-ink-muted hover:text-ink-primary px-3 py-2 rounded-lg hover:bg-surface-elevated/60 transition-colors"
            >
              How It Works
            </a>
            <Link to="/auth/login" className="btn-secondary text-sm px-4">
              Sign in
            </Link>
            <button type="button" onClick={handleOpenFleet} className="btn-primary text-sm px-4">
              Open Fleet Console
              <ArrowRight className="w-4 h-4 hidden sm:inline" />
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <HeroChamber />

      {/* Main Content */}
      <main
        id="main-content"
        className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20 space-y-20 sm:space-y-28"
      >
        {/* Interactive Rogue Agent Simulator */}
        <InteractiveSimulator />

        {/* Section 2: Technical Architecture Proof */}
        <section id="architecture-proof" aria-labelledby="architecture-heading" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-rule-frame/70">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-surface-elevated border border-rule-frame text-ink-muted">
                <Layers className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>Defense-in-Depth Specification</span>
              </div>
              <h2
                id="architecture-heading"
                className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-ink-primary"
              >
                Technical Architecture &amp; Kernel Isolation
              </h2>
            </div>
            <p className="text-xs font-mono text-ink-muted bg-surface-elevated/70 px-3 py-1.5 rounded-lg border border-rule-frame/70 self-start sm:self-auto">
              SPEC: FIRECRACKER-V1.7 · LINUX KVM 5.10
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left 7 Columns: Containment Stack */}
            <article className="lg:col-span-7 card p-6 sm:p-8 flex flex-col justify-between space-y-7">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span>Hardware Root of Trust · KVM</span>
                  </div>
                  <span className="font-mono text-xs text-ink-muted border border-rule-frame px-2.5 py-0.5 rounded-md bg-bg-base">
                    Ring -1 /dev/kvm
                  </span>
                </div>

                <h3 className="font-display font-semibold text-xl text-ink-primary">
                  Hardware-Enforced MicroVM Containment Stack
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Unlike Docker containers that share the host kernel, every untrusted AI agent
                  process executes in its own dedicated Firecracker microVM with an independent
                  Linux 5.10 kernel, memory space, and chroot jailer.
                </p>
              </div>

              {/* 4 Containment Layers */}
              <div className="space-y-2.5 font-mono text-xs">
                {containmentLayers.map((layer) => (
                  <div
                    key={layer.level}
                    className={`p-3.5 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                      layer.highlight
                        ? 'bg-surface-elevated/90 border-rule-frame'
                        : 'bg-bg-base/80 border-rule-frame/70'
                    }`}
                  >
                    <div className="flex items-start sm:items-center gap-3 min-w-0">
                      <span className="px-2 py-0.5 text-[11px] font-bold rounded-md bg-surface-elevated border border-rule-frame text-ink-muted shrink-0">
                        {layer.level}
                      </span>
                      <div className="min-w-0">
                        <span className="text-ink-primary font-semibold block sm:inline">
                          {layer.title}
                        </span>
                        <span className="text-ink-muted text-xs block sm:inline sm:ml-2">
                          {layer.detail}
                        </span>
                      </div>
                    </div>
                    <span className="self-start sm:self-center px-2.5 py-0.5 text-[11px] font-mono rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                      {layer.badge}
                    </span>
                  </div>
                ))}
              </div>

              {/* Benchmarks */}
              <div className="pt-5 border-t border-rule-frame/70 grid grid-cols-3 gap-3 font-mono text-center">
                <div className="p-3 rounded-lg bg-bg-base/70 border border-rule-frame/60">
                  <span className="text-[11px] text-ink-muted uppercase block">Boot Latency</span>
                  <span className="text-sm sm:text-base font-semibold text-ink-primary mt-0.5 block">
                    &lt; 125ms
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-bg-base/70 border border-rule-frame/60">
                  <span className="text-[11px] text-ink-muted uppercase block">Memory Base</span>
                  <span className="text-sm sm:text-base font-semibold text-ink-primary mt-0.5 block">
                    &lt; 5MB / VM
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-bg-base/70 border border-rule-frame/60">
                  <span className="text-[11px] text-ink-muted uppercase block">Escape Risk</span>
                  <span className="text-sm sm:text-base font-semibold text-emerald-400 mt-0.5 block">
                    0 (Zero Shared)
                  </span>
                </div>
              </div>
            </article>

            {/* Right 5 Columns: Telemetry & Security Cards */}
            <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
              {/* Card 1: Financial Safeguard */}
              <article className="card p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400 uppercase tracking-wider">
                      <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Financial Safeguard</span>
                    </div>
                    <span className="font-mono text-xs text-ink-muted border border-rule-frame px-2 py-0.5 rounded-md bg-bg-base">
                      sub-second
                    </span>
                  </div>

                  <h3 className="font-display font-semibold text-lg text-ink-primary">
                    Real-Time Token Burn Ceiling
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    The host proxy meters streaming API tokens in memory. If an autonomous agent
                    enters a recursive loop or exceeds the policy cap, the Firecracker pause API
                    freezes execution instantly.
                  </p>
                </div>

                <div className="p-4 bg-bg-base/80 border border-rule-frame/70 rounded-lg font-mono text-xs space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] border-b border-rule-frame/60 pb-2">
                    <span className="text-ink-muted">THROTTLING PIPELINE</span>
                    <span className="text-emerald-400">ACTIVE METERING</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-ink-muted">Trip to Freeze Latency</span>
                    <span className="text-ink-primary font-semibold">&lt; 50ms verified</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-ink-muted">Interception Method</span>
                    <span className="text-ink-primary font-semibold">SIGSTOP / cgroup</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-ink-muted">Token Meter Rate</span>
                    <span className="text-ink-primary font-semibold">Redis Streams</span>
                  </div>
                </div>
              </article>

              {/* Card 2: Egress Whitelist & Key Vault */}
              <article className="card p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400 uppercase tracking-wider">
                      <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Zero Host Exposure</span>
                    </div>
                    <span className="font-mono text-xs text-ink-muted border border-rule-frame px-2 py-0.5 rounded-md bg-bg-base">
                      mTLS Egress
                    </span>
                  </div>

                  <h3 className="font-display font-semibold text-lg text-ink-primary">
                    Outbound Domain Whitelist &amp; Key Vault
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    API keys never touch the microVM disk or filesystem. The host reverse proxy
                    injects AES-256 encrypted credentials in flight while blocking non-whitelisted
                    destinations.
                  </p>
                </div>

                <div className="p-3.5 bg-bg-base/80 border border-rule-frame/70 rounded-lg font-mono text-xs space-y-2">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-rule-frame/50">
                    <span className="text-ink-primary flex items-center gap-2 min-w-0 truncate">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="truncate">api.openai.com:443</span>
                    </span>
                    <span className="text-emerald-400 font-semibold shrink-0">ALLOWED</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-rule-frame/50">
                    <span className="text-ink-primary flex items-center gap-2 min-w-0 truncate">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="truncate">api.anthropic.com:443</span>
                    </span>
                    <span className="text-emerald-400 font-semibold shrink-0">ALLOWED</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-ink-muted flex items-center gap-2 min-w-0 truncate">
                      <XCircle className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                      <span className="truncate">* (RFC 1918 / Arbitrary)</span>
                    </span>
                    <span className="text-ink-muted font-semibold shrink-0">DROPPED</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Section 3: Quick Start CLI Guide */}
        <section
          id="quickstart"
          aria-labelledby="quickstart-heading"
          className="card p-6 sm:p-8 space-y-6"
        >
          <div className="pb-5 border-b border-rule-frame/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2
                id="quickstart-heading"
                className="font-display font-bold text-2xl text-ink-primary"
              >
                Manage Sandboxes from the Command Line
              </h2>
              <p className="text-sm text-ink-muted mt-1">
                Everything you run with{' '}
                <code className="text-emerald-400 font-mono">./sandboxctl</code> updates live on
                the web dashboard in real time.
              </p>
            </div>
            <button
              type="button"
              onClick={handleOpenFleet}
              className="btn-secondary text-sm shrink-0"
            >
              Open Web Fleet Dashboard
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Step 1 */}
            <div className="rounded-xl border border-rule-frame/80 bg-bg-base/70 p-5 space-y-3.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-semibold text-ink-primary">
                  1. CHECK CONTROL PLANE &amp; HOSTS
                </span>
                <span className="text-ink-muted">sandboxctl status</span>
              </div>
              <div className="p-3 bg-surface-bulkhead rounded-lg border border-rule-frame flex items-center justify-between gap-3 font-mono">
                <code className="text-xs sm:text-sm text-emerald-400 overflow-x-auto whitespace-nowrap">
                  ./sandboxctl status &amp;&amp; ./sandboxctl list
                </code>
                <button
                  type="button"
                  onClick={() => copyCommand('status', './sandboxctl status && ./sandboxctl list')}
                  className="btn-secondary px-2.5 py-1.5 min-h-[32px] text-xs shrink-0"
                  title="Copy command"
                >
                  {copiedCmd === 'status' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              <p className="text-xs text-ink-muted leading-relaxed">
                Shows whether the backend API on port 8000 is healthy, active KVM nodes, and
                running microVMs.
              </p>
            </div>

            {/* Step 2 */}
            <div className="rounded-xl border border-rule-frame/80 bg-bg-base/70 p-5 space-y-3.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-semibold text-ink-primary">
                  2. DEPLOY MICROVM &amp; TEST KILLSWITCH
                </span>
                <span className="text-ink-muted">sandboxctl deploy</span>
              </div>
              <div className="p-3 bg-surface-bulkhead rounded-lg border border-rule-frame flex items-center justify-between gap-3 font-mono">
                <code className="text-xs sm:text-sm text-emerald-400 overflow-x-auto whitespace-nowrap">
                  ./sandboxctl deploy --name cli-test --policy '{`{"max_cost_usd": 0.01}`}'
                  --scenario loop
                </code>
                <button
                  type="button"
                  onClick={() =>
                    copyCommand(
                      'deploy',
                      `./sandboxctl deploy --name cli-test --policy '{"max_cost_usd": 0.01}' --scenario loop`
                    )
                  }
                  className="btn-secondary px-2.5 py-1.5 min-h-[32px] text-xs shrink-0"
                  title="Copy command"
                >
                  {copiedCmd === 'deploy' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              <p className="text-xs text-ink-muted leading-relaxed">
                Boots a live microVM on the backend, streams tokens in your terminal, and freezes
                it automatically when $0.01 is spent.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer role="contentinfo" className="border-t border-rule-frame/70 bg-surface-bulkhead/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink-muted">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
            <span className="font-semibold text-ink-primary">Cloud Sandbox</span>
            <span className="text-rule-frame">·</span>
            <span>Hardware-isolated microVM runtime</span>
            <span className="text-rule-frame">·</span>
            <span>Firecracker v1.7.0 | Linux KVM 5.10</span>
          </div>

          <div className="flex items-center gap-5">
            <a href="#demo" className="hover:text-ink-primary transition-colors">
              Demo
            </a>
            <Link to="/style-tile" className="hover:text-ink-primary transition-colors">
              Style Tile
            </Link>
            <a
              href="https://github.com/adityaguram/sandboxCloud"
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink-primary transition-colors"
            >
              GitHub
            </a>
            <span className="text-emerald-400">Status: 100%</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

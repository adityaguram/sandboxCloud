import React, { useEffect, useState } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Terminal,
  Settings as SettingsIcon,
  LogOut,
  LayoutDashboard,
  Zap,
  Shield,
  Home,
} from 'lucide-react'
import { useAuthStore } from '../../store/auth'

export function AppLayout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, clearAuth } = useAuthStore()
  const [backendOnline, setBackendOnline] = useState<boolean>(true)

  useEffect(() => {
    let active = true
    const checkHealth = async () => {
      try {
        const res = await fetch('/api/v1/health')
        if (active) setBackendOnline(res.ok)
      } catch {
        if (active) setBackendOnline(false)
      }
    }
    checkHealth()
    const timer = setInterval(checkHealth, 5000)
    return () => {
      active = false
      clearInterval(timer)
    }
  }, [])

  const handleLogout = () => {
    clearAuth()
    navigate('/')
  }

  const navLinkClass = (active: boolean) =>
    `px-3.5 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
      active
        ? 'bg-surface-elevated text-ink-primary border border-rule-frame/90 shadow-sm'
        : 'text-ink-muted hover:text-ink-primary hover:bg-surface-elevated/60 border border-transparent'
    }`

  return (
    <div className="min-h-screen bg-bg-base text-ink-primary flex flex-col">
      {/* Clean Frosted Top Navigation */}
      <header className="border-b border-rule-frame/70 bg-surface-bulkhead/85 backdrop-blur-md sticky top-0 z-30">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center group-hover:border-emerald-400/60 transition-colors">
                <Terminal className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="font-display font-bold text-base tracking-tight text-ink-primary">
                Cloud Sandbox
              </span>
            </Link>

            <div className="flex items-center gap-1">
              <Link to="/" className={navLinkClass(pathname === '/')}>
                <Home className="w-4 h-4" />
                <span>Home</span>
              </Link>

              <Link
                to="/dashboard"
                className={navLinkClass(
                  pathname === '/dashboard' || pathname.startsWith('/sandbox/')
                )}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Fleet Console</span>
              </Link>

              <a href="/#demo" className={navLinkClass(false)}>
                <Zap className="w-4 h-4 text-emerald-400" />
                <span>Simulator</span>
              </a>

              <Link to="/settings" className={navLinkClass(pathname === '/settings')}>
                <SettingsIcon className="w-4 h-4" />
                <span>Settings &amp; CLI</span>
              </Link>

              {user?.is_admin && (
                <Link
                  to="/admin"
                  className={`hidden md:inline-flex ${navLinkClass(pathname.startsWith('/admin'))}`}
                >
                  <Shield className="w-4 h-4" />
                  <span>Admin</span>
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span
              className={`hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono border ${
                backendOnline
                  ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
                  : 'bg-surface-elevated border-rule-frame text-ink-muted'
              }`}
              title={
                backendOnline
                  ? 'Connected to live Control Plane on port 8000'
                  : 'Control Plane offline (using local fallback)'
              }
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  backendOnline ? 'bg-emerald-400 animate-pulse' : 'bg-ink-muted'
                }`}
              />
              {backendOnline ? 'Control Plane :8000' : 'Offline Fallback'}
            </span>

            <div className="hidden md:flex items-center gap-2.5 pl-3 border-l border-rule-frame/70">
              <div className="w-8 h-8 rounded-full bg-surface-elevated border border-rule-frame flex items-center justify-center text-xs font-semibold text-ink-primary">
                {user?.email ? user.email[0].toUpperCase() : 'U'}
              </div>
              <div className="text-sm font-medium text-ink-primary truncate max-w-[140px]">
                {user?.display_name ?? user?.email ?? 'Operator'}
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title="Sign out"
              aria-label="Sign out"
              className="p-2 text-ink-muted hover:text-ink-primary hover:bg-surface-elevated rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}

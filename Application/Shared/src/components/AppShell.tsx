import React from 'react';

export interface NavItem<T extends string> {
  id: T;
  label: string;
  icon: React.ReactNode;
  count?: number;
}

export interface AppShellProps<T extends string> {
  brandTitle: string;
  brandSubtitle: string;
  brandBadge: string;
  navItems: NavItem<T>[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  topBarRight?: React.ReactNode;
  sidebarFooter?: React.ReactNode;
  children: React.ReactNode;
}

export function AppShell<T extends string>({
  brandTitle,
  brandSubtitle,
  brandBadge,
  navItems,
  activeTab,
  onTabChange,
  topBarRight,
  sidebarFooter,
  children,
}: AppShellProps<T>) {
  return (
    <div className="safai-layout">
      <aside className="safai-sidebar">
        <div className="safai-brand">
          <div className="safai-brand-icon" aria-hidden="true">
            S
          </div>
          <div>
            <div className="safai-brand-title">{brandTitle}</div>
            <div className="safai-brand-sub">{brandSubtitle}</div>
          </div>
        </div>

        <nav className="safai-nav" aria-label={`${brandTitle} navigation`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`safai-nav-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => onTabChange(item.id)}
            >
              <span className="safai-nav-btn-left">
                {item.icon}
                <span>{item.label}</span>
              </span>
              {item.count !== undefined && (
                <span className="safai-nav-count">{item.count}</span>
              )}
            </button>
          ))}
        </nav>

        {sidebarFooter && <div className="safai-sidebar-footer">{sidebarFooter}</div>}
      </aside>

      <div className="safai-main">
        <header className="safai-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="safai-badge safai-badge--success">{brandBadge}</span>
            <span className="safai-muted">Server-Authoritative Workflow</span>
          </div>
          {topBarRight}
        </header>

        <main className="safai-content">{children}</main>
      </div>
    </div>
  );
}


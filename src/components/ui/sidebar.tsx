"use client";

import React, {
  createContext,
  useContext,
  useState,
  type ReactNode
} from "react";
import { cn } from "@/lib/utils";

type SidebarContextValue = {
  collapsed: boolean;
  toggle: () => void;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <SidebarContext.Provider
      value={{ collapsed, toggle: () => setCollapsed((c) => !c) }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const ctx = useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar must be used within SidebarProvider");
  return ctx;
}

export function Sidebar({
  className,
  children
}: {
  className?: string;
  children: ReactNode;
}) {
  const { collapsed } = useSidebar();
  return (
    <aside
      className={cn(
        "hidden md:flex flex-col border-r border-border bg-sidebar",
        collapsed ? "w-20" : "w-60",
        className
      )}
    >
      {children}
    </aside>
  );
}

export function SidebarContent({
  className,
  children
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex-1 overflow-y-auto", className)}>{children}</div>
  );
}

export function SidebarTrigger({
  className
}: {
  className?: string;
}) {
  const { toggle } = useSidebar();
  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background hover:bg-accent md:mr-1",
        className
      )}
      aria-label="Toggle sidebar"
    >
      <div className="space-y-1">
        <span className="block h-[2px] w-4 bg-foreground" />
        <span className="block h-[2px] w-4 bg-foreground" />
      </div>
    </button>
  );
}

export function SidebarGroup({
  className,
  children
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("px-3 py-2", className)}>{children}</div>;
}

export function SidebarGroupLabel({
  children
}: {
  children: ReactNode;
}) {
  return (
    <div className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
      {children}
    </div>
  );
}

export function SidebarMenu({
  children
}: {
  children: ReactNode;
}) {
  return <ul className="space-y-1">{children}</ul>;
}

export function SidebarMenuItem({
  children
}: {
  children: ReactNode;
}) {
  return <li>{children}</li>;
}

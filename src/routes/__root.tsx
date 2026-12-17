import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { AppStateProvider } from "@/components/app-state";
import { AppShell } from "@/components/app-shell";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-8 text-center">
      <p className="font-number text-7xl font-bold text-gold">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold">这张牌不在牌堆里</h1>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">你访问的页面不存在，回到首页看看今晚有什么好局。</p>
      <Link to="/" className="mt-7 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">返回首页</Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-8 text-center">
      <h1 className="font-display text-2xl font-semibold">这一局暂时没发好牌</h1>
      <p className="mt-3 text-sm text-muted-foreground">页面加载遇到问题，请重新再试一次。</p>
      <button onClick={() => { router.invalidate(); reset(); }} className="mt-7 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">重新加载</button>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Cover 德扑酒馆 · 今晚好牌开场" },
      { name: "description", content: "Cover 德扑酒馆顾客端：预约到店、主题活动、冠军榜与会员签到。" },
      { name: "author", content: "Cover 德扑酒馆" },
      { property: "og:title", content: "Cover 德扑酒馆" },
      { property: "og:description", content: "一杯好酒，一桌好牌。立即预约今晚的座位。" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Serif+SC:wght@500;600;700&display=swap" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return <html lang="zh-CN"><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <AppStateProvider>
        <AppShell><Outlet /></AppShell>
        <Toaster position="top-center" richColors />
      </AppStateProvider>
    </QueryClientProvider>
  );
}

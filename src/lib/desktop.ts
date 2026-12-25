/** What the desktop shell offers the page (see desktop/app/preload.cjs). */
export interface DesktopBridge {
  exportPdf(printPath: string, filename: string): Promise<{ saved?: string; canceled?: boolean; error?: string }>;
  updates: {
    info(): Promise<{ current: string; canInstall: boolean; error?: undefined } | { error: string }>;
    check(): Promise<{ latest: string; available: boolean; error?: undefined } | { error: string }>;
    download(): Promise<{ ready: string; error?: undefined } | { error: string }>;
    install(): Promise<{ error?: string }>;
    onProgress(callback: (percent: number) => void): () => void;
  };
}

/** Undefined in a browser. */
export function desktopBridge(): DesktopBridge | undefined {
  return typeof window === "undefined" ? undefined : (window as unknown as { korasaDesktop?: DesktopBridge }).korasaDesktop;
}

/** True inside the Korasa desktop app. */
export function isDesktop() {
  return desktopBridge() !== undefined;
}

/// <reference types="vite/client" />

interface Window {
  /** index.html 内联：GitHub token 混淆串（secret.ts de 还原）；host 为本地开发时的兜底 */
  config: { hash: string; host?: string };
  /** 调试用：手动加密一个 token（secret.ts 挂上来） */
  encrypt?: (token: string, host?: string) => string;
}

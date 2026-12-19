import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// 自托管英文字体（OFL，经 @fontsource 打包进产物，运行时无外部请求）
// DESIGN.md §3.1 定稿：Schoolbell 英文标题 / Caveat 日期小注 / JetBrains Mono 代码
import '@fontsource/schoolbell/400.css';
import '@fontsource/caveat/400.css';
import '@fontsource/caveat/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';

import './styles/main.css';
import './styles/prose.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

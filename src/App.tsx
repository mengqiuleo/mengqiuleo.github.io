import { HashRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { DocumentTitle } from './components/layout/DocumentTitle';
import { CrayonFilters } from './components/doodles/CrayonFilters';
import { Home } from './routes/Home';
import { Blog } from './routes/Blog';
import { About } from './routes/About';
import { PostDetail } from './routes/PostDetail';

/**
 * §8.5 路由映射：/ /blog /about /blog/:slug。
 * HashRouter：GitHub Pages 静态托管 + 与旧站 /#/blog/:number 的 URL 保持兼容
 * （DESIGN.md §11.1：静态托管建议 hash 路由）。
 */
export default function App() {
  return (
    <>
      {/* §5.1 全局蜡笔滤镜：App 挂载一次。
          纸背景（.paper-bg）已移到 Layout 根元素上——随文档滚动（§4.2）。 */}
      <CrayonFilters />
      <HashRouter>
        <DocumentTitle />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<PostDetail />} />
            <Route path="about" element={<About />} />
          </Route>
        </Routes>
      </HashRouter>
    </>
  );
}

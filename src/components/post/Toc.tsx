import { useEffect, useState } from 'react';
import { PencilLine } from '../layout/PencilLine';
import { rngFrom, roughLinePath } from '../../lib/rough';
import type { TocItem } from '../../lib/toc';

/* ---------------- scroll-spy（§10.1） ---------------- */

function useActiveHeading(items: TocItem[]): string | null {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const els = items
      .map((it) => document.getElementById(it.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      // §10.1：视口 20%~30% 的高度作为触发带
      { rootMargin: '-20% 0px -70% 0px' },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.map((i) => i.id).join('|')]);

  return active;
}

/* ---------------- 激活项左侧的 3px 蜡笔小短横（§10.1） ---------------- */

function CrayonBar() {
  // 14px 的小短横不需要滤镜，路径歪度就够了
  const d = roughLinePath(14, 1.5, rngFrom('toc-bar'));
  return (
    <svg width="14" height="4" aria-hidden="true" className="-mt-px overflow-visible">
      <path
        d={d}
        className="stroke-crayon"
        strokeWidth={3}
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/* ---------------- 条目（桌面/移动抽屉共用） ---------------- */

function TocList({
  items,
  active,
  onNavigate,
}: {
  items: TocItem[];
  active: string | null;
  onNavigate?: () => void;
}) {
  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    onNavigate?.();
  };

  return (
    <ul className="space-y-2.5">
      {items.map((it) => {
        const on = it.id === active;
        return (
          <li key={it.id} style={it.level === 3 ? { paddingLeft: 10 } : undefined}>
            <button
              type="button"
              onClick={() => jump(it.id)}
              className={
                'flex w-full items-start gap-1.5 text-left text-[13px] leading-relaxed transition-colors ' +
                (on ? 'text-ink' : 'text-pencil hover:text-ink-mid')
              }
            >
              {on && <CrayonBar />}
              <span className="flex-1">{it.text}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/* ---------------- 桌面 TOC：右侧留白区 sticky（§10.1，≥1280px） ---------------- */

export function TocDesktop({ items }: { items: TocItem[] }) {
  const active = useActiveHeading(items);
  /* hidden/xl:block/定位由 PostLayout 的 TOC 容器负责，这里只做 sticky */
  return (
    <aside
      aria-label="文章目录"
      className="sticky top-[120px] max-h-[70vh] overflow-y-auto"
    >
      {/* 用户定稿 2026-12-19：不放"目录"标题文字，顶部一根铅笔短线作视觉锚 */}
      <PencilLine className="w-16 opacity-70" />
      <div className="mt-4">
        <TocList items={items} active={active} />
      </div>
    </aside>
  );
}

/* ---------------- 移动 TOC：手写按钮 + 全宽抽屉（§10.2） ---------------- */

export function TocMobile({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(false);
  const active = useActiveHeading(items);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="mt-5 xl:hidden">
      {/* 入口也是终端风格：$ ls（用户定稿 2026-12-19，不放"目录"二字） */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 font-code text-sm text-pencil transition-colors hover:text-ink"
      >
        <span className="text-crayon">$</span>
        <span>ls</span>
        {/* 手绘小下箭头 */}
        <svg width="14" height="9" viewBox="0 0 14 9" aria-hidden="true" className="mt-0.5">
          <path
            d="M 2 2.5 C 4.5 5 7 7 7 7 C 7 7 9.5 5 12 2.5"
            className="stroke-pencil"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-paper/95 px-5 pt-20 md:px-6">
          <div className="mx-auto max-w-(--content-max)">
            <div className="flex items-center justify-between">
              <span className="font-code text-sm text-crayon">
                <span className="text-crayon">$</span> ls ./
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="font-note text-lg text-pencil transition-colors hover:text-ink"
              >
                close ✕
              </button>
            </div>
            <PencilLine className="mt-1 w-16 opacity-70" />
            <div className="mt-6">
              <TocList items={items} active={active} onNavigate={() => setOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

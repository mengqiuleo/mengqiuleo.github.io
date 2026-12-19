import { Page } from "../components/layout/Page";
import { PencilLine } from "../components/layout/PencilLine";
import { CrayonUnderline } from "../components/doodles/CrayonUnderline";
import { CrayonCircle } from "../components/doodles/CrayonCircle";
import { Pig } from "../components/doodles/sketches/Pig";
import { tiltOf } from "../lib/hash";

/** Skills 从文案里来：桌面端 / 小程序 / Web / AI Agent / 后端（用户原话，不虚构） */
const SKILLS = [
  "electron",
  "react",
  "vue",
  "taro",
  "uni-app",
  "nestjs",
  "python",
  "docker",
];

/** 与首页同源的 GitHub 主页 */
const GITHUB_URL = "https://github.com/mengqiuleo";

/**
 * 关于页（DESIGN.md §8.4）。
 * 文案：用户提供（2026-12-19），保留原话的俏皮语气，只理顺标点、去 emoji（§12 禁令）。
 * 字体：个人页整页手写——中文沐瑶体、英文 Schoolbell（--font-hand-mixed 混排）。
 * 装饰预算：小猪(1) + Skills 铅笔圈组(1) + 结尾句高亮(1) = 3 处，到顶（§5.3）。
 */
export function About() {
  return (
    <Page>
      <h1
        className="w-fit font-hand-en text-4xl leading-tight tracking-[0.02em] text-ink md:text-5xl"
        style={{ transform: `rotate(${tiltOf("Who am I?")}deg)` }}
      >
        Who am I?
      </h1>

      {/* 右上：手绘小猪（用户提供的手绘稿，potrace 矢量化） */}
      <Pig className="float-right mt-2 w-20 text-ink md:w-28" />

      {/* 自我介绍：整页手写（个人页例外）；"总是在等"一串念白用铅笔灰，像嘟囔 */}
      <div className="mt-8 max-w-180 space-y-6 font-hand-mixed text-lg leading-[1.9] text-ink md:text-xl">
        <p>
          哈喽，我是 xiaoy，24
          届前端工程师，坐标杭州（希望有一天能成为数字游民）。
          这里用来记录一些无聊的生活日常。现在工作主写桌面端，顺便维护小程序和
          Web，下班有空了整点 AI agent，后端也在慢慢捡起来——不管学不学，AI
          的气氛要在。
        </p>
        <p>
          ISTJ，香水爱好者，最常用的几款：大吉岭茶、赤霞橘光、Le Labo 33。
          一直对六爻很感兴趣，但从来没精进过。人机感很重，可以一直吃一样的饭。
          最近又迷上了 CCD，还想学点外语。希望我的人生除了敲代码之外，
          还有很多精彩的地方——
          <span className="text-pencil">
            目前还没实现（叹气），总是在等：等秋招拿到 offer
            就好了，等转正了就好了， 等这阵子忙完了就好了，等跳槽了就好了，等……
          </span>
        </p>
      </div>

      {/* Skills：小标 + 细铅笔下线；每个词一圈淡铅笔圈 */}
      <div className="mt-12 clear-both">
        <p className="w-fit font-hand-en text-2xl text-ink md:text-3xl">
          Skills
        </p>
        <PencilLine className="mt-1 w-20 opacity-70" />
        <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-4">
          {SKILLS.map((s) => (
            <li key={s} className="font-hand-mixed text-xl text-ink-mid">
              <CrayonCircle
                color="pencil"
                opacity={0.4}
                seed={`skill-${s}`}
                thickness={2.5}
              >
                {s}
              </CrayonCircle>
            </li>
          ))}
        </ul>
      </div>

      {/* Contact：看机会的招呼 + 联系方式（WeChat ID 用等宽体，看得清、抄得对） */}
      <div className="mt-12">
        <p className="font-hand-en text-2xl text-ink md:text-3xl">Contact me</p>
        <p className="mt-2 font-hand-mixed text-lg leading-[1.9] text-ink-mid md:text-xl">
          现在看机会中，全国可飞——各位佬有合适的，请尽情地砸向我吧！
        </p>
        <p className="mt-3 font-hand-en text-xl text-pencil">
          <span className="mr-2">→</span>
          <span className="mr-1">WeChat:</span>
          <span className="font-code text-base text-ink-mid">real-pjyOwO</span>
          <span className="mx-3 text-pencil">/</span>
          <a
            href="mailto:pjy0813@163.com"
            className="font-code text-base text-ink-mid underline decoration-pencil/60 underline-offset-4 hover:decoration-ink"
          >
            pjy0813@163.com
          </a>
          <span className="mx-3 text-pencil">/</span>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="text-ink-mid underline decoration-pencil/60 underline-offset-4 hover:decoration-ink"
          >
            GitHub
          </a>
          <span aria-hidden="true"> ↗</span>
        </p>
      </div>

      {/* 页子最后一句：自问自答，蜡笔下划线收束——这句话是对的，只划重点、不涂不删（第 3 处装饰） */}
      <p
        className="mt-14 w-fit font-hand-mixed text-2xl text-ink md:text-3xl"
        style={{ transform: "rotate(-0.8deg)" }}
      >
        我会成功吗？早晚的事。
        <CrayonUnderline
          color="crayon"
          seed="about-motto"
          className="mt-1 w-full"
        />
      </p>
    </Page>
  );
}

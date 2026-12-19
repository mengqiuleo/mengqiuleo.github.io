import { PencilLine } from "./PencilLine";
import { Heart } from "../doodles/sketches/Sparkle";

/** DESIGN.md §7.2 页脚：折痕线 + 居中一行 Caveat 小字 */
export function Footer() {
  return (
    <footer className="pt-4 pb-10">
      <PencilLine />
      <p className="mx-auto mt-6 flex w-fit items-center gap-1.5 font-note text-lg text-pencil">
        made with
        <Heart />
        by xiaoy
      </p>
    </footer>
  );
}

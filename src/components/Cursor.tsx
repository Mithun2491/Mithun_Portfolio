import { useEffect, useRef } from "react";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || !dot.current || !ring.current) return;
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let frame = 0;
    const update = () => {
      const speed = reducedMotion.matches ? 1 : 0.15;
      ringX += (targetX - ringX) * speed;
      ringY += (targetY - ringY) * speed;
      dot.current!.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      ring.current!.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      frame = requestAnimationFrame(update);
    };
    const move = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      const target = event.target as Element | null;
      const interactive = target?.closest("a, button, .project, .github-chip");
      const project = target?.closest(".project");
      const input = target?.closest("input, textarea, select, [contenteditable='true']");
      ring.current!.classList.toggle("cursor-active", Boolean(interactive));
      ring.current!.classList.toggle("cursor-project", Boolean(project));
      ring.current!.classList.toggle("cursor-hidden", Boolean(input));
    };
    const hide = () => { ring.current?.classList.add("cursor-hidden"); dot.current?.classList.add("cursor-hidden"); };
    const show = () => { ring.current?.classList.remove("cursor-hidden"); dot.current?.classList.remove("cursor-hidden"); };
    const down = () => ring.current?.classList.add("cursor-down");
    const up = () => ring.current?.classList.remove("cursor-down");
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", hide);
    window.addEventListener("pointerenter", show);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    frame = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", hide);
      window.removeEventListener("pointerenter", show);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return <div className="custom-cursor" aria-hidden="true"><div ref={dot} className="cursor-dot" /><div ref={ring} className="cursor-ring">View</div></div>;
}

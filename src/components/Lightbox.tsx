import { useState, useRef, useEffect, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "../types/portfolio";
export default function Lightbox({
  items,
  start = 0,
  close,
  children,
}: {
  items: Photo[];
  start?: number;
  close: () => void;
  children?: ReactNode;
}) {
  const [index, set] = useState(start),
    ref = useRef<HTMLDialogElement>(null),
    touch = useRef(0);
  const move = (d: number) => set((i) => (i + d + items.length) % items.length);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  const item = items[index];
  return (
    <dialog
      ref={ref}
      className={children ? "detail" : ""}
      aria-label={item.alt}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
    >
      <div>
        <button className="circle dismiss" aria-label="Close" onClick={close}>
          <X />
        </button>
        <figure
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const delta = touch.current - e.changedTouches[0].clientX;
            if (Math.abs(delta) > 45) move(Math.sign(delta));
          }}
        >
          <img key={index} src={item.src} alt={item.alt} />
          {items.length > 1 && (
            <>
              <button
                className="circle prev"
                aria-label="Previous"
                onClick={() => move(-1)}
              >
                <ChevronLeft />
              </button>
              <button
                className="circle next"
                aria-label="Next"
                onClick={() => move(1)}
              >
                <ChevronRight />
              </button>
            </>
          )}
          <figcaption aria-live="polite">
            {item.caption}{" "}
            {items.length > 1 && index + 1 + " / " + items.length}
          </figcaption>
        </figure>
        {children}
      </div>
    </dialog>
  );
}

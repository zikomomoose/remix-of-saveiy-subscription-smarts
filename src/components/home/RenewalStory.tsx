import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { clampProgress, drawRenewalDial, ease, getRenewalBeat } from "./renewalDial";

const chapters = [
  {
    position: 0,
    tab: "The free trial",
    eyebrow: "Subscriptions · UPI AutoPay · Bills",
    title: "Know what’s",
    emphasis: "renewing.",
    description: "Track subscriptions, UPI AutoPay and recurring bills in one place. Get a heads-up before the next charge.",
    action: "See the first charge",
    artwork: "A machined renewal dial marks the start of a free trial on 15 June.",
    date: "15 JUN",
    amount: "₹0 today",
  },
  {
    position: 0.44,
    tab: "The first charge",
    eyebrow: "22 June · First charge",
    title: "A week later,",
    emphasis: "it’s ₹499.",
    description: "The free trial ends and the first monthly payment goes through.",
    action: "Rewind one day",
    artwork: "The dial’s metal layers separate to reveal a ₹499 monthly charge on 22 June.",
    date: "22 JUN",
    amount: "₹499 a month",
  },
  {
    position: 1,
    tab: "Before it renews",
    eyebrow: "21 June · Renewal reminder",
    title: "Rewind a day.",
    emphasis: "Get a heads-up.",
    description: "Saveiy reminds you the trial ends tomorrow, while you still have time to review the plan.",
    action: "Get Saveiy",
    artwork: "The dial comes back together on 21 June. The trial ends tomorrow, with ₹499 due on 22 June.",
    date: "21 JUN",
    amount: "₹499 due tomorrow",
  },
] as const;

export default function RenewalStory() {
  const storyRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentChapter = useRef(0);
  const canvasReady = useRef(false);
  const [chapter, setChapter] = useState(0);
  const [ready, setReady] = useState(false);
  const face = chapters[chapter];

  const renderPosition = useCallback((progress: number) => {
    const story = storyRef.current;
    const canvas = canvasRef.current;
    if (!story || !canvas) return;

    const next = getRenewalBeat(progress);
    if (currentChapter.current !== next) {
      currentChapter.current = next;
      setChapter(next);
    }

    const bronze = ease(0.15, 0.42, progress) * (1 - ease(0.55, 0.89, progress));
    story.style.setProperty("--story-bronze", String(bronze));
    story.style.setProperty("--story-mint", String(ease(0.60, 1, progress)));
    story.style.setProperty("--story-position", String((progress * 100).toFixed(1)) + "%");

    if (drawRenewalDial(canvas, progress) && !canvasReady.current) {
      canvasReady.current = true;
      setReady(true);
    }
  }, []);

  useEffect(() => {
    const story = storyRef.current;
    const pin = pinRef.current;
    const canvas = canvasRef.current;
    if (!story || !pin || !canvas) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let mounted = true;
    const requestPaint = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const distance = story.offsetHeight - pin.offsetHeight;
        const progress = motion.matches || distance <= 0
          ? chapters[currentChapter.current].position
          : clampProgress(-story.getBoundingClientRect().top / distance);
        renderPosition(progress);
      });
    };

    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(requestPaint);
    resize?.observe(canvas);
    resize?.observe(story);
    window.addEventListener("scroll", requestPaint, { passive: true });
    window.addEventListener("resize", requestPaint);
    motion.addEventListener("change", requestPaint);
    void document.fonts?.ready.then(() => {
      if (mounted) requestPaint();
    });
    requestPaint();

    return () => {
      mounted = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestPaint);
      window.removeEventListener("resize", requestPaint);
      motion.removeEventListener("change", requestPaint);
      resize?.disconnect();
    };
  }, [renderPosition]);

  function jumpTo(index: number) {
    const story = storyRef.current;
    const pin = pinRef.current;
    if (!story || !pin) return;

    const distance = story.offsetHeight - pin.offsetHeight;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || distance <= 0) {
      renderPosition(chapters[index].position);
      return;
    }

    const top = window.scrollY + story.getBoundingClientRect().top;
    window.scrollTo({ top: Math.ceil(top + distance * chapters[index].position), behavior: "smooth" });
  }

  return (
    <section className="renewal-story" ref={storyRef} data-chapter={chapter} aria-labelledby="home-heading">
      <div className="renewal-story__pin" ref={pinRef}>
        <div className="renewal-story__stage homepage-frame">
          <div className="renewal-story__copy">
            <div className="renewal-story__words" key={chapter}>
              <p className="homepage-eyebrow">{face.eyebrow}</p>
              <h1 id="home-heading">
                {face.title} <em>{face.emphasis}</em>
              </h1>
              <p className="renewal-story__description">{face.description}</p>
            </div>
            <div className="renewal-story__actions">
              <button
                className="homepage-action"
                type="button"
                onClick={() => {
                  if (chapter < chapters.length - 1) {
                    jumpTo(chapter + 1);
                  } else {
                    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
                    document.getElementById("get-app")?.scrollIntoView({ behavior });
                  }
                }}
              >
                {face.action}
                {chapter < chapters.length - 1 ? (
                  <ArrowDown size={16} aria-hidden="true" />
                ) : (
                  <ArrowUpRight size={16} aria-hidden="true" />
                )}
              </button>
            </div>
            <span className="sr-only" role="status">{face.eyebrow}. {face.description}</span>
          </div>

          <div
            className="renewal-story__art"
            role="img"
            aria-label={face.artwork}
            data-ready={ready}
          >
            <div className="renewal-story__plinth" aria-hidden="true" />
            <div className="renewal-story__fallback" aria-hidden="true">
              <strong>{face.date}</strong>
              <span>{face.amount}</span>
            </div>
            <canvas ref={canvasRef} aria-hidden="true" />
          </div>
        </div>

        <nav className="renewal-story__chapters homepage-frame" aria-label="Renewal story">
          {chapters.map(({ tab }, index) => (
            <button key={tab} type="button" aria-current={chapter === index ? "step" : undefined} onClick={() => jumpTo(index)}>
              {tab}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}

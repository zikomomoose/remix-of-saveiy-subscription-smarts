import { useEffect, useRef } from "react";
import { chapterStarts, chapterStops, chapterWeights, clampProgress, easedRange, paintRenewalDial, renewalChapter } from "./renewalDial";

const content = [
  {
    "name": "The free trial",
    "intro": "Subscriptions · UPI AutoPay · Bills",
    "heading": "Know what’s",
    "accent": "renewing.",
    "body": "Track recurring payments and get a heads-up before the next charge.",
    "action": "Follow a free trial",
    "dial": "15 JUN",
    "art": "An assembled metal dial marks a streaming trial that starts at ₹0 on 15 June."
  },
  {
    "name": "The first charge",
    "intro": "22 June · First charge",
    "heading": "A week later,",
    "accent": "it’s ₹499.",
    "body": "The trial ends on 22 June. The first payment goes through and the plan renews every month.",
    "action": "Rewind one day",
    "dial": "22 JUN",
    "art": "The bezel, gear and face separate to reveal the first ₹499 charge on 22 June."
  },
  {
    "name": "Before it renews",
    "intro": "21 June · Renewal reminder",
    "heading": "Rewind a day.",
    "accent": "Get a heads-up.",
    "body": "Saveiy reminds you the trial ends tomorrow. You still have time to review the plan.",
    "action": "Get Saveiy",
    "dial": "21 JUN",
    "art": "The dial is assembled again on 21 June. The trial ends tomorrow and ₹499 is due on 22 June."
  }
];

function attachRenewalStory(story: HTMLElement) {
  const stage = story.querySelector<HTMLElement>(".renewal-story__stage");
  const header = story.closest(".premium-home")?.querySelector<HTMLElement>(".premium-home__nav");
  const art = stage?.querySelector<HTMLElement>(".renewal-story__art");
  const canvas = art?.querySelector("canvas");
  const fallback = art?.querySelector<HTMLElement>(".renewal-story__fallback");
  const action = stage?.querySelector<HTMLButtonElement>(".renewal-story__action button");
  if (!stage || !art || !canvas || !fallback || !action) return;

  const ctx = canvas.getContext("2d");
  const chapters = Array.from(stage.querySelectorAll<HTMLButtonElement>(".renewal-story__chapters button"));
  const sceneNodes = Array.from(stage.querySelectorAll<HTMLElement>(".renewal-story__scene"));
  const actionLabels = Array.from(action.querySelectorAll<HTMLElement>(".renewal-story__action-label"));
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const shortViewport = window.matchMedia("(max-height: 510px)");
  let active = true;

  let current = -1;
  let start = 0;
  let travel = 1;
  let width = 0;
  let height = 0;
  let frame = 0;
  let previousProgress: number | undefined;
  let pinEnabled = false;

  function paint(progress: number) {
    if (progress === previousProgress) return;
    previousProgress = progress;
    const index = renewalChapter(progress);
    const weights = chapterWeights(progress);

    sceneNodes.forEach((node, i) => {
      const direction = progress < chapterStarts[i] ? 1 : -1;
      const offset = (1 - weights[i]) * 9 * direction + "px";
      node.style.setProperty("--scene-opacity", String(weights[i]));
      node.style.setProperty("--scene-offset", offset);
      actionLabels[i].style.setProperty("--scene-opacity", String(weights[i]));
      actionLabels[i].style.setProperty("--scene-offset", offset);
    });

    if (current !== index) {
      current = index;
      stage.dataset.chapter = String(index);
      art.setAttribute("aria-label", content[index].art);
      if (!ctx) fallback.textContent = content[index].dial;
      action.setAttribute("aria-label", content[index].action);
      sceneNodes.forEach((node, i) => node.setAttribute("aria-hidden", String(i !== index)));
      chapters.forEach((button, i) => {
        if (i === index) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
    }

    stage.style.setProperty("--story-progress", (100 * progress).toFixed(2) + "%");
    stage.style.setProperty("--story-amber", String(easedRange(.14, .43, progress) * (1 - easedRange(.53, .85, progress))));
    stage.style.setProperty("--story-green", String(easedRange(.61, .96, progress)));
    stage.style.setProperty("--story-seam", String(easedRange(.79, 1, progress)));
    if (ctx && width > 0 && height > 0) {
      paintRenewalDial(ctx, width, height, progress);
      art.dataset.drawn = "";
    }
  }

  function renderPosition() {
    frame = 0;
    paint(pinEnabled ? clampProgress((window.scrollY - start) / travel) : chapterStops[Math.max(0, current)]);
  }

  function measure() {
    const availableHeight = window.innerHeight - (header?.offsetHeight ?? 0);
    pinEnabled = !motion.matches && !shortViewport.matches && stage.offsetHeight <= availableHeight + 2;
    story.toggleAttribute("data-scroll-ready", pinEnabled);
    start = window.scrollY + story.getBoundingClientRect().top - (parseFloat(getComputedStyle(stage).top) || 0);
    travel = Math.max(1, story.offsetHeight - stage.offsetHeight);
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    if (ctx && width > 0 && height > 0) {
      const scale = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    }
    previousProgress = undefined;
    renderPosition();
  }

  function selectChapter(index: number) {
    if (!pinEnabled) {
      paint(chapterStops[index]);
      return;
    }
    window.scrollTo({ top: start + travel * chapterStops[index], behavior: "smooth" });
  }

  const selectActions = chapters.map((button, index) => {
    const select = () => selectChapter(index);
    button.addEventListener("click", select);
    return select;
  });

  function advance() {
    if (current < 2) {
      selectChapter(current + 1);
      return;
    }
    document.getElementById("get-app")?.scrollIntoView({ behavior: motion.matches ? "auto" : "smooth" });
  }

  function schedulePosition() {
    if (!frame && pinEnabled) frame = requestAnimationFrame(renderPosition);
  }

  action.addEventListener("click", advance);
  window.addEventListener("scroll", schedulePosition, { passive: true });
  window.addEventListener("resize", measure);
  motion.addEventListener("change", measure);
  shortViewport.addEventListener("change", measure);
  document.fonts?.ready.then(() => { if (active) measure(); });
  measure();

  return () => {
    active = false;
    if (frame) cancelAnimationFrame(frame);
    action.removeEventListener("click", advance);
    chapters.forEach((button, index) => button.removeEventListener("click", selectActions[index]));
    window.removeEventListener("scroll", schedulePosition);
    window.removeEventListener("resize", measure);
    motion.removeEventListener("change", measure);
    shortViewport.removeEventListener("change", measure);
  };
}

export default function RenewalStory() {
  const story = useRef<HTMLElement>(null);

  useEffect(() => {
    if (story.current) return attachRenewalStory(story.current);
  }, []);

  return (
    <section id="top" className="renewal-story" aria-labelledby="renewal-title" ref={story}>
      <div className="renewal-story__stage" data-chapter="0">
        <div className="premium-home__wrap renewal-story__layout">
          <div className="renewal-story__copy">
            <h1 className="sr-only" id="renewal-title">Know what’s renewing.</h1>
            <div className="renewal-story__scenes">
              {content.map((scene, index) => (
                <div className="renewal-story__scene" key={scene.name} data-scene={index} aria-hidden={index !== 0}>
                  <p className="premium-home__eyebrow">{scene.intro}</p>
                  <p className="premium-home__display renewal-story__heading">
                    <span>{scene.heading}</span>
                    <em>{scene.accent}</em>
                  </p>
                  <p className="renewal-story__description">{scene.body}</p>
                </div>
              ))}
            </div>
            <div className="renewal-story__action">
              <button className="premium-home__button" type="button" aria-label={content[0].action}>
                {content.map((scene, index) => (
                  <span className="renewal-story__action-label" key={scene.name} data-scene={index} aria-hidden="true">
                    {scene.action}{index === 2 ? " ↗" : " ↓"}
                  </span>
                ))}
              </button>
            </div>
          </div>
          <div className="renewal-story__art" role="img" aria-label={content[0].art}>
            <div className="renewal-story__plinth" aria-hidden="true" />
            <div className="renewal-story__fallback" aria-hidden="true">{content[0].dial}</div>
            <canvas aria-hidden="true" />
          </div>
        </div>
        <nav className="premium-home__wrap renewal-story__chapters" aria-label="Renewal story">
          {content.map(({ name }, index) => (
            <button type="button" key={name} aria-current={index === 0 ? "step" : undefined}>{name}</button>
          ))}
        </nav>
      </div>
    </section>
  );
}

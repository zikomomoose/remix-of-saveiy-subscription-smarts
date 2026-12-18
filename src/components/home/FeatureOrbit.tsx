import { useEffect, useRef } from "react";

function attachFeatureOrbit(orbit: HTMLDivElement) {
  const panels = [...orbit.querySelectorAll<HTMLElement>(".feature-orbit__panel")];
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const panelProperties = [
    "--orbit-x", "--orbit-y", "--orbit-z", "--orbit-yaw",
    "--orbit-roll", "--orbit-scale", "--orbit-opacity",
  ];
  const tau = Math.PI * 2;
  let frame = 0;

  function ease(start: number, end: number, value: number) {
    const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
    return t * t * (3 - 2 * t);
  }

  function update() {
    frame = 0;
    orbit.toggleAttribute("data-running", !preference.matches);
    if (preference.matches) {
      orbit.style.removeProperty("--phone-yaw");
      orbit.style.removeProperty("--phone-roll");
      orbit.style.removeProperty("--orbit-track-opacity");
      panels.forEach((panel) => panelProperties.forEach((property) => panel.style.removeProperty(property)));
      return;
    }

    const bounds = orbit.getBoundingClientRect();
    const viewport = innerHeight;
    if (bounds.bottom < 0 || bounds.top > viewport || !bounds.width) return;

    const progress = (viewport * .94 - bounds.top) / (viewport * .64 + bounds.height * .20);
    const sweep = .67 * tau;
    const turn = Math.PI - sweep * (1 - ease(.22, .92, progress));
    const glow = ease(.04, .48, progress);
    orbit.style.setProperty("--orbit-track-opacity", String(.5 + .5 * glow));
    orbit.style.setProperty("--phone-yaw", (-12 + Math.sin(turn) * 9 * glow) + "deg");
    orbit.style.setProperty("--phone-roll", (-7 + Math.cos(turn) * 3 * glow) + "deg");

    panels.forEach((panel, index) => {
      const angle = turn + index * tau / panels.length;
      const side = Math.cos(angle);
      const depth = Math.sin(angle);
      const rise = ease(.04 + index * .034, .37 + index * .04, progress);
      panel.style.setProperty("--orbit-x", (side * bounds.width * .264 * rise) + "px");
      panel.style.setProperty("--orbit-y", ((depth * .235 - side * .047) * bounds.height * rise) + "px");
      panel.style.setProperty("--orbit-z", (depth * 81 * rise) + "px");
      panel.style.setProperty("--orbit-yaw", (-side * 23 * rise) + "deg");
      panel.style.setProperty("--orbit-roll", (side * 9 * rise) + "deg");
      panel.style.setProperty("--orbit-scale", String(.75 + rise * (.22 + depth * .035)));
      panel.style.setProperty("--orbit-opacity", String(rise * (.9 + depth * .10)));
    });
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function applyMotionPreference() {
    if (frame) cancelAnimationFrame(frame);
    update();
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  preference.addEventListener("change", applyMotionPreference);
  update();

  const entering = Array.from(orbit.closest(".premium-home")?.querySelectorAll<HTMLElement>(".premium-home__section h2, .premium-features__list, .premium-compare__table") ?? []);
  let observer: IntersectionObserver | undefined;
  if ("IntersectionObserver" in window && !preference.matches) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        (target as HTMLElement).dataset.sectionEnter = "visible";
        observer?.unobserve(target);
      });
    }, { threshold: .15 });
    entering.forEach((element) => {
      if (element.getBoundingClientRect().top <= innerHeight) return;
      element.dataset.sectionEnter = "waiting";
      observer?.observe(element);
    });
  }

  return () => {
    if (frame) cancelAnimationFrame(frame);
    window.removeEventListener("scroll", scheduleUpdate);
    window.removeEventListener("resize", scheduleUpdate);
    preference.removeEventListener("change", applyMotionPreference);
    observer?.disconnect();
    entering.forEach((element) => { delete element.dataset.sectionEnter; });
  };
}

export default function FeatureOrbit() {
  const orbit = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (orbit.current) return attachFeatureOrbit(orbit.current);
  }, []);

  return (
    <div className="feature-orbit" ref={orbit} aria-hidden="true">
      <div className="feature-orbit__light" />
      <div className="feature-orbit__track" />
      <div className="feature-orbit__stage">
      <div className="feature-orbit__phone">
        <div className="feature-orbit__glass">
          <span className="feature-orbit__camera" />
          <div className="feature-orbit__wordmark">saveiy<span>.</span></div>
          <div className="feature-orbit__phone-label">This month</div>
          <div className="feature-orbit__total">₹847</div>
          <div className="feature-orbit__phone-bars"><span /><span /><span /><span /><span /><span /><span /></div>
          <div className="feature-orbit__phone-row"><span>Streaming</span><strong>₹499</strong></div>
          <div className="feature-orbit__phone-row"><span>Music</span><strong>₹199</strong></div>
          <div className="feature-orbit__phone-row"><span>Cloud storage</span><strong>₹149</strong></div>
          <span className="feature-orbit__home-bar" />
        </div>
      </div>
      <div className="feature-orbit__panel feature-orbit__panel--subscriptions">
        <div className="feature-orbit__panel-title">Subscriptions<span>03</span></div>
        <div className="feature-orbit__entry"><i /><span>Streaming</span><strong>₹499</strong></div>
        <div className="feature-orbit__entry"><i /><span>Music</span><strong>₹199</strong></div>
        <div className="feature-orbit__entry"><i /><span>Cloud storage</span><strong>₹149</strong></div>
      </div>
      <div className="feature-orbit__panel feature-orbit__panel--renewal">
        <div className="feature-orbit__panel-title">Next renewal<span>↗</span></div>
        <div className="feature-orbit__date">22 <span>Jun</span></div>
        <div className="feature-orbit__entry"><span>Streaming</span><strong>₹499</strong></div>
      </div>
      <div className="feature-orbit__panel feature-orbit__panel--spend">
        <div className="feature-orbit__panel-title">Monthly spend</div>
        <div className="feature-orbit__amount">₹847</div>
        <div className="feature-orbit__meter"><span /><span /><span /></div>
        <div className="feature-orbit__meter-label">3 recurring payments</div>
      </div>
      </div>
    </div>
  );
}

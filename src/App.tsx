import { createEngine } from "./world/engine";

import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { destinations } from "./world/config";
import type { Mood, Vehicle, DriveMode, CameraMode } from "./world/config";
import { controlValue, useDriving, useKeys } from "./world/useDriving";
import ParkMap from "./world/ParkMap";
import { glows, loadGarage, paints, saveGarage } from "./world/garage";
import type { Garage, Glow, Paint } from "./world/garage";
import DestinationContent from "./world/DestinationContent";
import { profile } from "./data/profile";
import "./motorsport.css";
import "./experience-enhancements.css";
import "./storytelling.css";
import "./gold.css";
import "./professional.css";
import "./entrance.css";
const Profile = lazy(() => import("./Profile"));
const Circuit = lazy(() => import("./components/Circuit"));
class SceneBoundary extends Component<
  { children: ReactNode; onUnavailable: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onUnavailable();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function saved<T extends string>(key: string, values: T[], fallback: T): T {
  try {
    const value = localStorage.getItem(key) as T;
    return values.includes(value) ? value : fallback;
  } catch {
    return fallback;
  }
}
const PROFILE_PATH = "/profile";
const onProfilePath = () =>
  typeof location !== "undefined" &&
  location.pathname.replace(/\/+$/, "") === PROFILE_PATH;
function RideIcon({ bike = false }: { bike?: boolean }) {
  return (
    <svg viewBox="0 0 48 25" aria-hidden="true">
      {bike ? (
        <>
          <circle cx="10" cy="17" r="6" />
          <circle cx="38" cy="17" r="6" />
          <path d="M10 17L20 7L28 17H10M28 17L33 4H28M33 4L38 17M16 6H23" />
        </>
      ) : (
        <>
          <path d="M4 18V12L9 10L15 4H30L37 10L44 12V18H39M9 18H33M12 10H34M20 4V10" />
          <circle cx="10" cy="18" r="4" />
          <circle cx="37" cy="18" r="4" />
        </>
      )}
    </svg>
  );
}
export default function App() {
  const [classic, setClassicState] = useState(onProfilePath),
    [intro, setIntro] = useState(true),
    [menu, setMenu] = useState<"map" | "settings" | null>(null),
    [stop, setStop] = useState<number | null>(null);
  const [vehicle, setVehicle] = useState<Vehicle>(() =>
    saved("kg.vehicle.v1", ["car", "bike"], "car"),
  );
  const [mood, setMood] = useState<Mood>(() =>
    saved("kg.mood.v1", ["sunset", "night", "day"], "night"),
  );
  const [garage, setGarage] = useState<Garage>(loadGarage);
  useEffect(() => saveGarage(garage), [garage]);
  const [mode, setMode] = useState<DriveMode>("free"),
    [cameraMode, setCameraMode] = useState<CameraMode>("chase"),
    [low, setLow] = useState(false);
  const [reduced, setReduced] = useState(
      () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    ),
    [flat, setFlat] = useState(false),
    [sceneReady, setSceneReady] = useState(false),
    [manualPause, setManualPause] = useState(false);
  // The Quick profile lives at /profile so it can be shared and bookmarked.
  const setClassic = useCallback((on: boolean) => {
    setClassicState(on);
    if (on) setSceneReady(false);
    const target = on ? PROFILE_PATH : "/";
    if (location.pathname !== target) history.pushState(null, "", target);
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    const sync = () => {
      const on = onProfilePath();
      setClassicState(on);
      if (on) setSceneReady(false);
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const [visited, setVisited] = useState<number[]>([]),
    [sound, setSound] = useState(false);
  const audio = useRef<ReturnType<typeof createEngine> | null>(null);
  const lite = useRef<HTMLCanvasElement>(null);
  const paused =
    intro || classic || menu !== null || stop !== null || manualPause;
  const visit = useCallback((i: number) => {
    setStop(i);
    setVisited((v) => (v.includes(i) ? v : [...v, i]));
  }, []);
  const tourEnd = useCallback(() => {
    setMode("free");
  }, []);
  const game = useDriving({
    vehicle,
    mode,
    paused,
    onVisit: visit,
    onTourEnd: tourEnd,
  });
  const panel = useRef<HTMLDialogElement>(null),
    returnFocus = useRef<HTMLElement | null>(null),
    worldFocus = useRef<HTMLDivElement>(null);
  const open = menu !== null || stop !== null;
  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement;
      panel.current?.showModal();
    } else {
      panel.current?.close();
      if (returnFocus.current?.isConnected) returnFocus.current.focus();
    }
  }, [open]);
  useEffect(() => {
    try {
      localStorage.setItem("kg.vehicle.v1", vehicle);
      localStorage.setItem("kg.mood.v1", mood);
    } catch {
      /* preferences are optional */
    }
  }, [vehicle, mood]);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const interact = () => {
    if (game.near >= 0) visit(game.near);
  };
  useKeys(game.controls, !paused && mode === "free", interact, game.reset, () =>
    setMenu("map"),
  );
  function closePanel() {
    setMenu(null);
    setStop(null);
  }
  function start(tour = false) {
    setIntro(false);
    setManualPause(false);
    setMode(tour ? "tour" : "free");
    if (tour) game.startTour();
    worldFocus.current?.focus();
    if (!audio.current) toggleSound();
  }
  function toggleSound() {
    if (!audio.current) {
      let engine: ReturnType<typeof createEngine>;
      try {
        engine = createEngine();
      } catch {
        return;
      }
      audio.current = engine;
      engine.ready.catch(() => {
        void engine.context.close();
        audio.current = null;
        setSound(false);
      });
    }
    void audio.current.context.resume();
    setSound((x) => !x);
  }
  useEffect(() => {
    let id = 0;
    function tick() {
      audio.current?.update(
        game.state.current,
        sound && !paused && !document.hidden,
      );
      id = requestAnimationFrame(tick);
    }
    tick();
    return () => cancelAnimationFrame(id);
  }, [game.state, paused, sound]);
  useEffect(() => {
    if (!flat || classic || (cameraMode !== "chase" && !intro)) return;
    let active = true,
      release: (() => void) | undefined;
    import("./world/model.js").then(({ liteTrack }) => {
      if (active && lite.current) {
        release = liteTrack(
          lite.current,
          game.state,
          destinations,
          paints[garage.paint].body,
          vehicle === "bike",
        );
        setSceneReady(true);
      }
    });
    return () => {
      active = false;
      release?.();
    };
  }, [flat, classic, cameraMode, intro, game.state, garage.paint, vehicle]);
  useEffect(
    () => () => {
      void audio.current?.context.close();
    },
    [],
  );
  const unavailable = useCallback(() => {
    setSceneReady(false);
    setFlat(true);
  }, []);
  const ready = useCallback(() => setSceneReady(true), []);
  const [showGuide, setShowGuide] = useState(false);
  const speed = paused
    ? 0
    : Math.round(Math.hypot(game.snapshot.vx, game.snapshot.vz) * 3.6);
  // Racing HUD: a simulated gearbox so the tach climbs and drops through the gears.
  const along =
    game.snapshot.vx * Math.sin(game.snapshot.heading) +
    game.snapshot.vz * Math.cos(game.snapshot.heading);
  const bands = [0, 28, 48, 66, 84, 100, 130];
  const gearIndex = Math.max(
    1,
    bands.findIndex((b) => speed < b),
  );
  const gear =
    along < -0.5 ? "R" : speed < 2 ? "N" : String(Math.min(gearIndex, 6));
  const lo = bands[gearIndex - 1] ?? 0,
    hi = bands[gearIndex] ?? 130;
  const rpm =
    speed < 2
      ? 0.12
      : Math.min(1, 0.28 + (0.72 * (speed - lo)) / Math.max(1, hi - lo));
  const nitro = game.snapshot.nitro,
    boosting = !paused && game.snapshot.boosting;
  const circuitVisible = sceneReady || (flat && !intro && cameraMode === "orbit");
  if (classic)
    return (
      <>
        <Suspense fallback={<p>Loading profile…</p>}>
          <Profile onBack={() => setClassic(false)} />
        </Suspense>
      </>
    );
  return (
    <div className={`motor-park theme-${mood}${intro ? " is-intro" : ""}`}>
      <div
        className={
          "speed-lines" + (boosting && !reduced && !intro ? " on" : "")
        }
        aria-hidden="true"
      />
      <a
        className="park-skip"
        href={PROFILE_PATH}
        onClick={(e) => {
          e.preventDefault();
          setClassic(true);
        }}
      >
        Skip driving · read quick profile
      </a>
      <div
        className="world-stage"
        ref={worldFocus}
        tabIndex={-1}
        aria-label="Driving area. WASD or arrows to drive, space to brake or drift, shift for nitro, E to interact, M for map."
      >
        {flat && (cameraMode === "chase" || intro) ? (
          <canvas className="kg-lite" ref={lite} />
        ) : flat ? (
          <div className="flat-world">
            <ParkMap
              state={game.snapshot}
              mood={mood}
              vehicle={vehicle}
              large
            />
          </div>
        ) : (
          <SceneBoundary onUnavailable={unavailable}>
            <Suspense fallback={null}>
              <Circuit
                state={game.state}
                vehicle={vehicle}
                mood={mood}
                near={game.near}
                cameraMode={cameraMode}
                reduced={reduced}
                low={low}
                intro={intro}
                garage={garage}
                onReady={ready}
              />
            </Suspense>
          </SceneBoundary>
        )}
      </div>
      {!circuitVisible && <div className="race-poster" aria-hidden="true" />}
      <div className="park-edge" />
      {(intro || !circuitVisible) && (
        <div className="circuit-caption" role="status">
          <span className={circuitVisible ? "circuit-light ready" : "circuit-light"} />
          {circuitVisible ? (flat ? "Lightweight circuit" : "Live 3D circuit") : "Preparing the circuit…"}
        </div>
      )}
      {intro && <div className="circuit-id" aria-hidden="true"><strong>07</strong><span>{vehicle === "car" ? "KG07 • MOTOR PARK" : "KG07 • MOTORCYCLE"}</span></div>}
      <header className="park-header">
        <button
          className="park-brand"
          onClick={() => setIntro(true)}
          aria-label="Welcome to Karthik's Motor Park"
        >
          <b>
            KG<span>↗</span>
          </b>
          <span>
            KARTHIK GUDURI<small>THE PERSONAL MOTOR PARK</small>
          </span>
        </button>
        <div className="header-actions">
          <div className="ride-switch" aria-label="Choose your vehicle">
            {(["car", "bike"] as Vehicle[]).map((v) => (
              <button
                key={v}
                aria-label={
                  v === "car" ? "Drive sports car" : "Ride motorcycle"
                }
                aria-pressed={vehicle === v}
                onClick={() => setVehicle(v)}
              >
                <RideIcon bike={v === "bike"} />
              </button>
            ))}
          </div>
          <button
            className="mood-button"
            onClick={() =>
              setMood(
                mood === "sunset"
                  ? "night"
                  : mood === "night"
                    ? "day"
                    : "sunset",
              )
            }
            aria-label={`Atmosphere: ${mood}. Change atmosphere.`}
          >
            <span>
              {mood === "sunset" ? "◒" : mood === "night" ? "☾" : "☀"}
            </span>
            <span>{mood === "night" ? "Neon night" : mood}</span>
          </button>
          <button
            onClick={() => setShowGuide((value) => !value)}
            className="settings-button"
            aria-label="Show driving controls"
            aria-expanded={showGuide}
          >
            ?
          </button>
          <button
            onClick={() => setMenu("settings")}
            className="settings-button"
            aria-label="Open settings"
          >
            ⚙
          </button>
          <button className="quick-profile" onClick={() => setClassic(true)}>
            <span className="qp-long">Quick profile</span>
            <span className="qp-short">Profile</span> ↗
          </button>
        </div>
      </header>
      {showGuide && (
        <aside className="driving-guide" aria-label="Driving controls">
          <strong>Explore your way</strong>
          <p>
            Use WASD or arrow keys to drive, E to explore a nearby destination,
            and M for the map. On touch devices use the on-screen controls. You
            can always select Quick profile for a standard accessible view.
          </p>
          <button onClick={() => setShowGuide(false)}>Close guide</button>
        </aside>
      )}
      <div className="park-status">
        <span className="live-dot" />
        {flat
          ? "Lightweight 3D"
          : mode === "tour"
            ? "GUIDED TOUR"
            : manualPause
              ? "PAUSED"
              : "AN OPEN WORLD. YOUR OWN PACE."}
      </div>
      {!intro && (
        <aside className="exploration">
          <span>{visited.length} / 5</span> places discovered
          <div>
            {destinations.map((d, i) => (
              <i key={d.id} className={visited.includes(i) ? "found" : ""} />
            ))}
          </div>
        </aside>
      )}
      {intro ? (
        <section className="welcome-card">
          <div className="intro-portrait" role="img" aria-label="Karthik Guduri in a black and gold racing suit" />
          <p className="park-eyebrow">{profile.role}</p>
          <h1>
            KARTHIK
            <br />
            <span>GUDURI</span>
          </h1>
          <p>{profile.tagline}</p>
          <div className="welcome-stats" aria-label="Professional highlights">
            {profile.stats.map(stat => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
          </div>
          <div className="welcome-actions">
            <button className="park-primary" onClick={() => start()}>
              Let’s drive <span aria-hidden="true">→</span>
            </button>
            <button onClick={() => start(true)}>Show me around →</button>
            <button
              className="welcome-profile"
              onClick={() => setClassic(true)}
            >
              Quick profile ↗
            </button>
          </div>
          <div className="welcome-controls">
            <button
              className="kg-open"
              onClick={async () => (await import("./world/model.js")).showCar()}
            >
              EXPLORE CAR IN 3D ↗
            </button>
          </div>
        </section>
      ) : (
        <>
          <button
            className="minimap-button"
            onClick={() => setMenu("map")}
            aria-label="Open park map and destinations"
          >
            <ParkMap state={game.snapshot} mood={mood} vehicle={vehicle} />
            <span>
              THE PARK MAP <kbd>M</kbd>
            </span>
          </button>
          <section className="drive-prompt" aria-live="polite">
            {game.near >= 0 ? (
              <button onClick={interact}>
                <span className="prompt-index">
                  {destinations[game.near].number}
                </span>
                <span>
                  <small>YOU’VE ARRIVED AT</small>
                  {destinations[game.near].name}
                </span>
                <kbd>E ↗</kbd>
              </button>
            ) : (
              <p>
                {mode === "tour"
                  ? "Enjoy the ride. Your next stop is ahead."
                  : "Follow your curiosity. Drive up to a glowing circle."}
              </p>
            )}
          </section>
          <aside
            className={
              "speedometer racing-hud" + (boosting ? " is-boosting" : "")
            }
            aria-label={`${speed} kilometres per hour, gear ${gear}, nitro ${Math.round(nitro * 100)} percent`}
          >
            <div className="tach" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <g transform="rotate(135 60 60)">
                  <circle
                    className="tach-track"
                    cx="60"
                    cy="60"
                    r="50"
                    pathLength="100"
                    strokeDasharray="75 100"
                  />
                  <circle
                    className="tach-red"
                    cx="60"
                    cy="60"
                    r="50"
                    pathLength="100"
                    strokeDasharray="10 100"
                    strokeDashoffset="-65"
                  />
                  <circle
                    className="tach-fill"
                    cx="60"
                    cy="60"
                    r="50"
                    pathLength="100"
                    strokeDasharray={`${(75 * rpm).toFixed(1)} 100`}
                  />
                </g>
              </svg>
              <span className="gear">{gear}</span>
            </div>
            <strong>
              {speed.toString().padStart(3, "0")}
              <small>KM/H</small>
            </strong>
            <div className="nitro" aria-hidden="true">
              <small>NITRO</small>
              <i style={{ width: `${Math.round(nitro * 100)}%` }} />
            </div>
            <span>
              {game.snapshot.lapStart === null
                ? "Cross the start line to time a lap"
                : `LAP ${game.snapshot.lapTime.toFixed(1)}s`}
            </span>
            {game.snapshot.bestLap !== null && (
              <span>BEST {game.snapshot.bestLap.toFixed(1)}s</span>
            )}
          </aside>
          <div className="drive-toolbar">
            <button
              onClick={() => {
                setMode("free");
                setManualPause((v) => !v);
              }}
            >
              {manualPause
                ? "Resume ▷"
                : mode === "tour"
                  ? "Take the wheel"
                  : "Pause Ⅱ"}
            </button>
            <button onClick={game.reset}>Unstuck ↺</button>
            <button
              onClick={() =>
                setCameraMode((v) => (v === "orbit" ? "chase" : "orbit"))
              }
            >
              {cameraMode === "orbit" ? "Chase camera" : "Overview camera"}
            </button>
            <button onClick={toggleSound} aria-pressed={sound}>
              {sound ? "Sound on ♪" : "Sound off"}
            </button>
          </div>
          {!paused && mode === "free" && (
            <div className="touch-controls" aria-label="Touch driving controls">
              {[
                ["left", "←"],
                ["right", "→"],
                ["reverse", "Reverse"],
                ["brake", "Brake"],
                ["boost", "Nitro"],
                ["go", "Go ↑"],
              ].map(([action, label]) => (
                <button
                  key={action}
                  className={`touch-${action}`}
                  aria-label={
                    action === "left"
                      ? "Steer left"
                      : action === "right"
                        ? "Steer right"
                        : label
                  }
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    controlValue(action, game.controls.current, true);
                  }}
                  onPointerUp={() =>
                    controlValue(action, game.controls.current, false)
                  }
                  onPointerCancel={() =>
                    controlValue(action, game.controls.current, false)
                  }
                  onLostPointerCapture={() =>
                    controlValue(action, game.controls.current, false)
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      controlValue(action, game.controls.current, true);
                    }
                  }}
                  onKeyUp={() =>
                    controlValue(action, game.controls.current, false)
                  }
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          <div className="desktop-drive-help">
            <kbd>WASD</kbd> drive <kbd>SPACE</kbd> brake / drift{" "}
            <kbd>SHIFT</kbd> nitro
          </div>
        </>
      )}
      <footer className="park-footer">
        <span>ARCHITECTURE / ENGINEERING / INNOVATION</span>
        <span>BUILT FOR THE JOURNEY.</span>
      </footer>
      <dialog
        ref={panel}
        className="park-panel"
        onCancel={closePanel}
        onClose={closePanel}
        aria-label={
          stop !== null
            ? destinations[stop].name
            : menu === "map"
              ? "Park map and destinations"
              : "Driving settings"
        }
      >
        <button
          className="panel-close"
          onClick={closePanel}
          autoFocus
          aria-label="Close panel"
        >
          ×
        </button>
        {stop !== null ? (
          <DestinationContent index={stop} />
        ) : menu === "map" ? (
          <>
            <p className="park-eyebrow">FIND YOUR NEXT TURN</p>
            <h2>Your world to explore.</h2>
            <ParkMap
              state={game.snapshot}
              mood={mood}
              vehicle={vehicle}
              large
            />
            <nav
              id="park-navigation"
              className="map-destinations"
              aria-label="Portfolio destinations"
            >
              {destinations.map((d, i) => (
                <button
                  key={d.id}
                  onClick={() => {
                    setMenu(null);
                    visit(i);
                  }}
                >
                  <span>{d.number}</span>
                  <strong>{d.name}</strong>
                  <span>{visited.includes(i) ? "✓" : "↗"}</span>
                </button>
              ))}
            </nav>
            <button
              className="panel-cta"
              onClick={() => {
                closePanel();
                start(true);
              }}
            >
              Take a guided tour →
            </button>
          </>
        ) : menu === "settings" ? (
          <>
            <p className="park-eyebrow">MAKE YOURSELF AT HOME</p>
            <h2>Your ride. Your mood.</h2>
            <fieldset>
              <legend>Vehicle</legend>
              {(["car", "bike"] as Vehicle[]).map((v) => (
                <button
                  key={v}
                  aria-pressed={vehicle === v}
                  onClick={() => setVehicle(v)}
                >
                  {v === "car" ? "Street racer" : "Superbike"}
                </button>
              ))}
            </fieldset>
            <fieldset className="garage-picker">
              <legend>Paint</legend>
              {(Object.keys(paints) as Paint[]).map((k) => (
                <button
                  key={k}
                  className="swatch"
                  style={{
                    ["--swatch" as string]: paints[k].body,
                    ["--swatch-accent" as string]: paints[k].accent,
                  }}
                  aria-pressed={garage.paint === k}
                  aria-label={paints[k].name}
                  title={paints[k].name}
                  onClick={() => setGarage((g) => ({ ...g, paint: k }))}
                />
              ))}
            </fieldset>
            <fieldset className="garage-picker">
              <legend>Underglow</legend>
              {(Object.keys(glows) as Glow[]).map((k) => (
                <button
                  key={k}
                  className={
                    "swatch" + (k === "off" ? " swatch-off" : " swatch-glow")
                  }
                  style={{
                    ["--swatch" as string]: glows[k].color || "transparent",
                  }}
                  aria-pressed={garage.glow === k}
                  aria-label={`Underglow: ${glows[k].name}`}
                  title={glows[k].name}
                  onClick={() => setGarage((g) => ({ ...g, glow: k }))}
                >
                  {k === "off" ? "Off" : ""}
                </button>
              ))}
            </fieldset>
            <label className="setting-row">
              <span>
                Livery<small>Racing graphics on the bodywork</small>
              </span>
              <input
                type="checkbox"
                checked={garage.livery}
                onChange={(e) =>
                  setGarage((g) => ({ ...g, livery: e.target.checked }))
                }
              />
            </label>
            <fieldset>
              <legend>Atmosphere</legend>
              {(["day", "sunset", "night"] as Mood[]).map((m) => (
                <button
                  key={m}
                  aria-pressed={mood === m}
                  onClick={() => setMood(m)}
                >
                  {m}
                </button>
              ))}
            </fieldset>
            <label className="setting-row">
              <span>
                Reduced camera motion<small>A steady overhead view</small>
              </span>
              <input
                type="checkbox"
                checked={reduced}
                onChange={(e) => setReduced(e.target.checked)}
              />
            </label>
            <label className="setting-row">
              <span>
                Performance mode
                <small>Fewer shadows and lower pixel density</small>
              </span>
              <input
                type="checkbox"
                checked={low}
                onChange={(e) => setLow(e.target.checked)}
              />
            </label>
            <button onClick={toggleSound} aria-pressed={sound}>
              {sound ? "Mute engine sound" : "Enable engine sound"}
            </button>
            <p>
              Audio •{" "}
              <a href="https://www.youtube.com/watch?v=nltPXKAN6BI">
                Ferrari 458 Speciale with F1 Exhaust FLAMES &amp; Revs by TvdL
                Films
              </a>{" "}
              ·{" "}
              <a href="https://creativecommons.org/licenses/by/3.0/">
                CC BY 3.0
              </a>{" "}
              · Excerpted, looped and pitch adjusted.
            </p>
            <h3>How to explore</h3>
            <p>
              WASD or arrows: steer, accelerate and reverse. Space: brake; hold
              it while steering to drift. Shift: nitro, which refills over time
              and faster while you drift. E: visit a nearby destination. M: map.
              R: respawn.
            </p>
            <p>
              Drive the track through all four checkpoints to complete a timed
              lap. Hit the ramp near the center to catch some air.
            </p>
            <button
              onClick={() => {
                closePanel();
                setClassic(true);
              }}
            >
              Read Quick Profile ↗
            </button>
          </>
        ) : null}
      </dialog>
    </div>
  );
}

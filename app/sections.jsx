import { Fragment } from "react";
import Image from "next/image";
import { profile, copy, links, pictures, resumeFile } from "./data";
function Picture({ slot }) {
  return slot.src ? (
    <Image
      fill
      unoptimized
      src={slot.src}
      alt={slot.alt}
      style={{ objectFit: "cover" }}
    />
  ) : (
    slot.alt
  );
}
export function Navigation({ v }) {
  return (
    <>
      <header
        style={{
          position: "sticky",
          top: "0",
          zIndex: "30",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          background: "rgba(6, 6, 8, 0.62)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
        }}
      >
        <nav
          aria-label={copy.Navigation.Primary}
          style={{
            maxWidth: "1440px",
            margin: "0 auto",
            minHeight: "var(--navh)",
            padding: "10px var(--pad)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <a
            href={copy.Navigation.Home}
            aria-label={copy.Navigation.ShivamSwamiHome}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              textDecoration: "none",
              color: "#ececf1",
            }}
          >
            <span
              aria-hidden={"true"}
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "12px",
                display: "grid",
                placeItems: "center",
                background: "#ececf1",
                color: "#060608",
                fontFamily: "var(--disp)",
                fontWeight: "800",
                fontSize: "16px",
                letterSpacing: "-0.04em",
              }}
            >
              {copy.Navigation.SS}
            </span>
            <span
              className={"brand-name"}
              style={{
                fontFamily: "var(--disp)",
                fontWeight: "600",
                fontSize: "18px",
                letterSpacing: "-0.02em",
              }}
            >
              {copy.Navigation.ShivamSwami}
              <span style={{ color: "#2ee6f6" }}>{copy.Navigation.symbol}</span>
            </span>
          </a>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              justifyContent: "flex-end",
            }}
          >
            <span
              className={"nav-desktop"}
              style={{ display: "flex", alignItems: "center", gap: "4px" }}
            >
              <a
                className={"nav-link " + v.nav.home}
                href={copy.Navigation.Home}
              >
                {copy.Navigation.Home2}
              </a>
              <a
                className={"nav-link " + v.nav.about}
                href={copy.Navigation.About}
              >
                {copy.Navigation.About2}
              </a>
              <a
                className={"nav-link " + v.nav.skills}
                href={copy.Navigation.Skills}
              >
                {copy.Navigation.Skills2}
              </a>
              <a
                className={"nav-link " + v.nav.projects}
                href={copy.Navigation.Projects}
              >
                {copy.Navigation.Projects2}
              </a>
              <a
                className={"nav-link " + v.nav.contact}
                href={copy.Navigation.Contact}
              >
                {copy.Navigation.Contact2}
              </a>
            </span>
            <a
              className={"btn-primary"}
              href={v.resumeUrl}
              target={"_blank"}
              rel={"noopener"}
              download={resumeFile}
              onClick={v.openResume}
              data-cursor-label={"Resume"}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                height: "44px",
                marginLeft: "8px",
                padding: "0 18px",
                borderRadius: "999px",
                background: "#2ee6f6",
                color: "#041014",
                fontSize: "14px",
                fontWeight: "600",
              }}
            >
              {copy.Navigation.Resume}
              <span aria-hidden={"true"}>{copy.Navigation.symbol2}</span>
            </a>
            <button
              type={"button"}
              className={"nav-burger dock-btn"}
              onClick={v.toggleMenu}
              aria-expanded={v.menuOpen}
              aria-controls={"mobile-menu"}
              aria-label={v.menuLabel}
              style={{
                marginLeft: "6px",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                width: "44px",
                padding: "0",
              }}
            >
              {v.menuOpen && (
                <>
                  <svg
                    aria-hidden={"true"}
                    width={"18"}
                    height={"18"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                  >
                    <path d={"M6 6l12 12M18 6L6 18"} />
                  </svg>
                </>
              )}
              {v.menuClosed && (
                <>
                  <svg
                    aria-hidden={"true"}
                    width={"18"}
                    height={"18"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                  >
                    <path d={"M4 8h16M4 16h16"} />
                  </svg>
                </>
              )}
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
export function Drawer({ v }) {
  return (
    <>
      {v.menuOpen && (
        <>
          <button
            type={"button"}
            className={"drawer-backdrop"}
            onClick={v.closeMenu}
            aria-label={copy.Drawer.CloseMenu}
            tabIndex={-1}
            style={{
              position: "fixed",
              inset: "0",
              zIndex: "39",
              border: "0",
              padding: "0",
              background: "rgba(0, 0, 0, 0.55)",
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
              cursor: "pointer",
            }}
          />
          <aside
            id={"mobile-menu"}
            className={"drawer"}
            role={"dialog"}
            aria-modal={"true"}
            aria-label={copy.Drawer.Menu}
            tabIndex={-1}
            onKeyDown={v.menuKey}
            data-lenis-prevent={""}
            style={{
              position: "fixed",
              top: "0",
              right: "0",
              bottom: "0",
              zIndex: "40",
              width: "min(380px, 88vw)",
              background: "#0b0b10",
              borderLeft: "1px solid rgba(255, 255, 255, 0.1)",
              boxShadow: "-30px 0 80px -20px rgba(0, 0, 0, 0.8)",
              padding: "14px 24px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "22px",
              overflowY: "auto",
              overscrollBehavior: "contain",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                minHeight: "44px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#8e8e9c",
                }}
              >
                {copy.Drawer.Menu}
              </span>
              <button
                type={"button"}
                className={"dock-btn"}
                onClick={v.closeMenu}
                aria-label={copy.Drawer.CloseMenu}
                style={{
                  width: "44px",
                  padding: "0",
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                }}
              >
                <svg
                  aria-hidden={"true"}
                  width={"18"}
                  height={"18"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.8"}
                  strokeLinecap={"round"}
                >
                  <path d={"M6 6l12 12M18 6L6 18"} />
                </svg>
              </button>
            </div>
            <nav
              aria-label={copy.Drawer.Mobile}
              style={{
                display: "flex",
                flexDirection: "column",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <a
                className={"menu-link"}
                href={copy.Drawer.Home}
                onClick={v.closeMenu}
                style={{
                  padding: "16px 0",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                  fontFamily: "var(--disp)",
                  fontSize: "30px",
                  fontWeight: "600",
                  letterSpacing: "-0.03em",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <span>{copy.Drawer.Home2}</span>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.Drawer.item01}
                </span>
              </a>
              <a
                className={"menu-link"}
                href={copy.Drawer.About}
                onClick={v.closeMenu}
                style={{
                  padding: "16px 0",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                  fontFamily: "var(--disp)",
                  fontSize: "30px",
                  fontWeight: "600",
                  letterSpacing: "-0.03em",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <span>{copy.Drawer.About2}</span>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.Drawer.item02}
                </span>
              </a>
              <a
                className={"menu-link"}
                href={copy.Drawer.Skills}
                onClick={v.closeMenu}
                style={{
                  padding: "16px 0",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                  fontFamily: "var(--disp)",
                  fontSize: "30px",
                  fontWeight: "600",
                  letterSpacing: "-0.03em",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <span>{copy.Drawer.Skills2}</span>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.Drawer.item03}
                </span>
              </a>
              <a
                className={"menu-link"}
                href={copy.Drawer.Projects}
                onClick={v.closeMenu}
                style={{
                  padding: "16px 0",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                  fontFamily: "var(--disp)",
                  fontSize: "30px",
                  fontWeight: "600",
                  letterSpacing: "-0.03em",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <span>{copy.Drawer.Projects2}</span>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.Drawer.item04}
                </span>
              </a>
              <a
                className={"menu-link"}
                href={copy.Drawer.Contact}
                onClick={v.closeMenu}
                style={{
                  padding: "16px 0",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                  fontFamily: "var(--disp)",
                  fontSize: "30px",
                  fontWeight: "600",
                  letterSpacing: "-0.03em",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <span>{copy.Drawer.Contact2}</span>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.Drawer.item05}
                </span>
              </a>
              <a
                className={"menu-link"}
                href={v.resumeUrl}
                onClick={v.openResumeMenu}
                target={"_blank"}
                rel={"noopener"}
                download={resumeFile}
                style={{
                  padding: "16px 0",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                  fontFamily: "var(--disp)",
                  fontSize: "30px",
                  fontWeight: "600",
                  letterSpacing: "-0.03em",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  color: "#2ee6f6",
                }}
              >
                <span>{copy.Drawer.Resume}</span>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.Drawer.item06}
                </span>
              </a>
            </nav>
            <div
              style={{
                marginTop: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#8e8e9c",
                }}
              >
                {copy.Drawer.Extras}
              </span>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button
                  type={"button"}
                  className={"dock-btn"}
                  onClick={v.menuAi}
                  style={{ border: "1px solid rgba(255, 255, 255, 0.16)" }}
                >
                  {copy.Drawer.AskAI}
                </button>
                <button
                  type={"button"}
                  className={"dock-btn"}
                  onClick={v.menuTerm}
                  style={{ border: "1px solid rgba(255, 255, 255, 0.16)" }}
                >
                  {copy.Drawer.Terminal}
                </button>
                <button
                  type={"button"}
                  className={"dock-btn"}
                  onClick={v.toggleSound}
                  aria-pressed={v.soundOn}
                  style={{ border: "1px solid rgba(255, 255, 255, 0.16)" }}
                >
                  {v.soundLabel}
                </button>
              </div>
              <a
                className={"u-link"}
                href={copy.Drawer.mailtoShivamswami8899GmailCom}
                style={{
                  fontSize: "14px",
                  color: "#b4b4c2",
                  alignSelf: "flex-start",
                }}
              >
                {copy.Drawer.shivamswami8899GmailCom}
              </a>
              <a
                className={"u-link"}
                href={copy.Drawer.tel918890440709}
                style={{
                  fontSize: "14px",
                  color: "#b4b4c2",
                  alignSelf: "flex-start",
                }}
              >
                {copy.Drawer.item918890440709}
              </a>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
export function Hero({ v }) {
  return (
    <>
      <section
        id={"home"}
        data-cursor-label={"Pulse"}
        style={{
          position: "relative",
          minHeight: "min(900px, 100svh)",
          marginTop: "calc(-1 * var(--navh) - 1px)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
        }}
      >
        <canvas
          data-scene={"hero"}
          ref={v.heroRef}
          aria-hidden={"true"}
          style={{
            position: "absolute",
            inset: "0",
            width: "100%",
            height: "100%",
            display: "block",
          }}
        />
        <div
          aria-hidden={"true"}
          style={{
            position: "absolute",
            left: "0",
            right: "0",
            bottom: "0",
            height: "340px",
            background:
              "linear-gradient( 180deg, rgba(6, 6, 8, 0) 0%, rgba(6, 6, 8, 0.9) 100% )",
            pointerEvents: "none",
          }}
        />
        <div
          data-hero-inner={""}
          style={{
            position: "relative",
            maxWidth: "1440px",
            width: "100%",
            margin: "0 auto",
            padding: "0 var(--pad) 60px",
            display: "flex",
            flexDirection: "column",
            gap: "30px",
            pointerEvents: "none",
          }}
        >
          <div
            data-hero-rise={""}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              flexWrap: "wrap",
              fontFamily: "var(--disp)",
              fontSize: "clamp(20px, 2vw, 26px)",
              fontWeight: "500",
              letterSpacing: "-0.015em",
              lineHeight: "1.25em",
            }}
          >
            <span style={{ color: "#b4b4c2" }}>{copy.Hero.HeyIMA}</span>
            <span
              style={{ display: "block", height: "1.25em", overflow: "hidden" }}
            >
              <span
                className={"roles"}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  color: "#2ee6f6",
                }}
              >
                <span style={{ height: "1.25em" }}>
                  {copy.Hero.fullStackDeveloper}
                </span>
                <span style={{ height: "1.25em" }}>
                  {copy.Hero.GenAIEngineer}
                </span>
                <span style={{ height: "1.25em" }}>
                  {copy.Hero.agenticAIBuilder}
                </span>
                <span style={{ height: "1.25em" }}>
                  {copy.Hero.fullStackDeveloper}
                </span>
              </span>
            </span>
          </div>
          <h1
            aria-label={copy.Hero.ShivamSwami}
            style={{
              margin: "0",
              fontFamily: "var(--disp)",
              fontWeight: "700",
              fontSize: "clamp(54px, 12vw, 186px)",
              lineHeight: "0.86",
              letterSpacing: "-0.05em",
              color: "#f2f2f6",
            }}
          >
            <span
              data-kin={""}
              aria-hidden={"true"}
              style={{
                display: "flex",
                flexWrap: "wrap",
                columnGap: "0.2em",
                overflow: "hidden",
                padding: "0.12em 0 0.06em",
                margin: "-0.12em 0 -0.06em",
              }}
            >
              {profile.name.split(" ").map((word, i) => (
                <span style={{ display: "inline-flex" }} key={word}>
                  {Array.from(word + (i ? "." : "")).map((ch, j) => (
                    <span
                      key={j}
                      className="kl"
                      style={ch === "." ? { color: "#2ee6f6" } : undefined}
                    >
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </h1>
          <div
            data-hero-rise={""}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "28px",
              flexWrap: "wrap",
              paddingTop: "26px",
              borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <p
              style={{
                margin: "0",
                maxWidth: "540px",
                fontSize: "18px",
                lineHeight: "1.6",
                color: "#b4b4c2",
                textWrap: "pretty",
              }}
            >
              {copy.Hero.IBuildReactInterfacesGenAIToolsAnd}
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "22px",
                flexWrap: "wrap",
              }}
            >
              <span
                className={"hide-sm"}
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "12px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#8e8e9c",
                }}
              >
                {copy.Hero.TouchTheCoreClickToPulse}
              </span>
              <a
                className={"btn-primary"}
                href={v.resumeUrl}
                target={"_blank"}
                rel={"noopener"}
                download={resumeFile}
                onClick={v.openResume}
                data-cursor-label={"Resume"}
                style={{
                  pointerEvents: "auto",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  height: "60px",
                  padding: "0 30px",
                  borderRadius: "999px",
                  background: "#2ee6f6",
                  color: "#041014",
                  fontWeight: "600",
                  fontSize: "16px",
                }}
              >
                {copy.Hero.ViewDownloadResume}
                <span aria-hidden={"true"}>{copy.Hero.symbol}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export function Marquee() {
  return (
    <>
      <div
        aria-label={copy.Marquee.TechnologiesIWorkWith}
        style={{
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          overflow: "hidden",
          padding: "30px 0",
          background: "#08080b",
        }}
      >
        <div
          className={"marquee"}
          style={{
            display: "flex",
            width: "max-content",
            gap: "0",
            fontFamily: "var(--disp)",
            fontWeight: "600",
            fontSize: "clamp(32px, 4.4vw, 60px)",
            letterSpacing: "-0.035em",
            lineHeight: "1",
            whiteSpace: "nowrap",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "48px",
              paddingRight: "48px",
            }}
          >
            <span>{copy.Marquee.React}</span>
            <span
              aria-hidden={"true"}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "1.2px #ececf1",
              }}
            >
              {copy.Marquee.NextJs}
            </span>
            <span
              aria-hidden={"true"}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
            <span>{copy.Marquee.ThreeJs}</span>
            <span
              aria-hidden={"true"}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "1.2px #ececf1",
              }}
            >
              {copy.Marquee.ModelContextProtocol}
            </span>
            <span
              aria-hidden={"true"}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
            <span>{copy.Marquee.ServerSentEvents}</span>
            <span
              aria-hidden={"true"}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "1.2px #ececf1",
              }}
            >
              {copy.Marquee.Supabase}
            </span>
            <span
              aria-hidden={"true"}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
            <span>{copy.Marquee.MediaPipe}</span>
            <span
              aria-hidden={"true"}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "1.2px #ececf1",
              }}
            >
              {copy.Marquee.NodeJs}
            </span>
            <span
              aria-hidden={"true"}
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
          </div>
          <div
            aria-hidden={"true"}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "48px",
              paddingRight: "48px",
            }}
          >
            <span>{copy.Marquee.React}</span>
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "1.2px #ececf1",
              }}
            >
              {copy.Marquee.NextJs}
            </span>
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
            <span>{copy.Marquee.ThreeJs}</span>
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "1.2px #ececf1",
              }}
            >
              {copy.Marquee.ModelContextProtocol}
            </span>
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
            <span>{copy.Marquee.ServerSentEvents}</span>
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "1.2px #ececf1",
              }}
            >
              {copy.Marquee.Supabase}
            </span>
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
            <span>{copy.Marquee.MediaPipe}</span>
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "1.2px #ececf1",
              }}
            >
              {copy.Marquee.NodeJs}
            </span>
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#2ee6f6",
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
export function About({ v }) {
  return (
    <>
      <section
        id={"about"}
        style={{
          padding: "clamp(96px, 11vw, 160px) var(--pad)",
          scrollMarginTop: "60px",
        }}
      >
        <div
          style={{
            maxWidth: "1312px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "clamp(72px, 8vw, 120px)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "clamp(40px, 6vw, 96px)",
              alignItems: "flex-start",
            }}
          >
            <div
              className={"reveal-scale"}
              style={{
                flex: "1 1 340px",
                minWidth: "0",
                maxWidth: "460px",
                position: "relative",
              }}
            >
              <div
                data-picture-slot={""}
                className={"portrait-slot"}
                style={{
                  width: "100%",
                  aspectRatio: "4 / 5",
                  borderRadius: "28px",
                  background: "#101117",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "grid",
                  placeItems: "center",
                  color: "#8e8e9c",
                  fontSize: "14px",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                {/* TODO: supply portrait in data.js */}
                <Picture slot={pictures.portrait} />
              </div>
              <div
                style={{
                  position: "absolute",
                  left: "20px",
                  bottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px 14px",
                  borderRadius: "999px",
                  background: "rgba(6, 6, 8, 0.72)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  fontFamily: "var(--mono)",
                  fontSize: "12px",
                  letterSpacing: "0.04em",
                  color: "#ececf1",
                }}
              >
                <span
                  aria-hidden={"true"}
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#2ee6f6",
                  }}
                />
                {copy.About.ShivamSwamiIndia}
              </div>
            </div>
            <div
              style={{
                flex: "1.4 1 460px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                gap: "34px",
                paddingTop: "8px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#8e8e9c",
                }}
              >
                {copy.About.item01About}
              </span>
              <h2
                className={"reveal-mask"}
                style={{
                  margin: "0",
                  fontFamily: "var(--disp)",
                  fontWeight: "500",
                  fontSize: "clamp(34px, 3.9vw, 56px)",
                  lineHeight: "1.06",
                  letterSpacing: "-0.035em",
                  textWrap: "balance",
                }}
              >
                {copy.About.FromFullStackDevelopmentToGenAIIBu}
                <span style={{ color: "#2ee6f6" }}>
                  {copy.About.peopleMeetAI}
                </span>
              </h2>
              <div
                className={"reveal"}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
                  fontSize: "17px",
                  lineHeight: "1.7",
                  color: "#b4b4c2",
                  maxWidth: "620px",
                }}
              >
                <p style={{ margin: "0" }}>
                  {copy.About.IStartedByBuildingResponsiveWebsit}
                </p>
                <p style={{ margin: "0" }}>
                  {copy.About.OutsideWorkIShipProductGradeSidePr}
                </p>
              </div>
              <div
                className={"reveal"}
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat( auto-fit, minmax(min(140px, 100%), 1fr) )",
                  gap: "1px",
                  background: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "20px",
                  overflow: "hidden",
                  marginTop: "6px",
                }}
              >
                <div
                  style={{
                    background: "#060608",
                    padding: "24px 22px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--disp)",
                      fontWeight: "600",
                      fontSize: "40px",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                    }}
                  >
                    {copy.About.item2023}
                  </span>
                  <span style={{ fontSize: "13px", color: "#8e8e9c" }}>
                    {copy.About.StartedFreelancing}
                  </span>
                </div>
                <div
                  style={{
                    background: "#060608",
                    padding: "24px 22px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--disp)",
                      fontWeight: "600",
                      fontSize: "40px",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                    }}
                  >
                    {copy.About.item10}
                  </span>
                  <span style={{ fontSize: "13px", color: "#8e8e9c" }}>
                    {copy.About.PortfolioProjects}
                  </span>
                </div>
                <div
                  style={{
                    background: "#060608",
                    padding: "24px 22px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--disp)",
                      fontWeight: "600",
                      fontSize: "40px",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                    }}
                  >
                    {copy.About.item28}
                  </span>
                  <span style={{ fontSize: "13px", color: "#8e8e9c" }}>
                    {copy.About.PublicRepositories}
                  </span>
                </div>
                <div
                  style={{
                    background: "#060608",
                    padding: "24px 22px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--disp)",
                      fontWeight: "600",
                      fontSize: "40px",
                      letterSpacing: "-0.04em",
                      lineHeight: "1",
                      color: "#2ee6f6",
                    }}
                  >
                    {copy.About.item200}
                  </span>
                  <span style={{ fontSize: "13px", color: "#8e8e9c" }}>
                    {copy.About.DSAProblemsSolved}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "34px" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: "24px",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.About.CareerPathDragToExplore}
                </span>
                <h3
                  className={"reveal-mask"}
                  style={{
                    margin: "0",
                    fontFamily: "var(--disp)",
                    fontWeight: "600",
                    fontSize: "clamp(36px, 4vw, 56px)",
                    lineHeight: "0.98",
                    letterSpacing: "-0.04em",
                  }}
                >
                  {copy.About.ExperienceEducation}
                </h3>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  type={"button"}
                  onClick={v.tlPrev}
                  aria-label={copy.About.PreviousEntry}
                  className={""}
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    border: "1px solid rgba(255, 255, 255, 0.18)",
                    background: "transparent",
                    color: "#ececf1",
                    fontSize: "18px",
                    cursor: "pointer",
                  }}
                >
                  {copy.About.symbol}
                </button>
                <button
                  type={"button"}
                  onClick={v.tlNext}
                  aria-label={copy.About.NextEntry}
                  className={""}
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    border: "1px solid rgba(255, 255, 255, 0.18)",
                    background: "transparent",
                    color: "#ececf1",
                    fontSize: "18px",
                    cursor: "pointer",
                  }}
                >
                  {copy.About.symbol2}
                </button>
              </div>
            </div>
            <div style={{ position: "relative" }}>
              <div
                aria-hidden={"true"}
                style={{
                  position: "absolute",
                  left: "0",
                  right: "0",
                  top: "7px",
                  height: "1px",
                  background: "rgba(255, 255, 255, 0.1)",
                }}
              />
              <div
                data-tl-line={""}
                aria-hidden={"true"}
                style={{
                  position: "absolute",
                  left: "0",
                  right: "0",
                  top: "7px",
                  height: "1px",
                  background:
                    "linear-gradient( 90deg, #2ee6f6, rgba(46, 230, 246, 0.15) )",
                  transformOrigin: "0 50%",
                }}
              />
              <ol
                data-tl-track={""}
                data-cursor-label={"Drag"}
                style={{
                  position: "relative",
                  margin: "0",
                  padding: "0 0 8px",
                  listStyle: "none",
                  display: "flex",
                  gap: "20px",
                  overflowX: "auto",
                  scrollSnapType: "x mandatory",
                  scrollbarWidth: "none",
                  cursor: "grab",
                  userSelect: "none",
                }}
              >
                <li
                  style={{
                    flex: "0 0 min(500px, 86%)",
                    scrollSnapAlign: "start",
                    display: "flex",
                    flexDirection: "column",
                    gap: "22px",
                  }}
                >
                  <span
                    aria-hidden={"true"}
                    style={{
                      width: "15px",
                      height: "15px",
                      borderRadius: "50%",
                      background: "#2ee6f6",
                      boxShadow: "0 0 0 6px rgba(46, 230, 246, 0.15)",
                    }}
                  />
                  <div
                    style={{
                      padding: "30px",
                      borderRadius: "24px",
                      background: "#0b0b10",
                      border: "1px solid rgba(46, 230, 246, 0.3)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "14px",
                      minHeight: "260px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: "13px",
                        color: "#2ee6f6",
                      }}
                    >
                      {copy.About.STARTPresent}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--disp)",
                        fontSize: "30px",
                        fontWeight: "600",
                        letterSpacing: "-0.03em",
                        lineHeight: "1.1",
                      }}
                    >
                      {copy.About.FullStackGenAIDeveloper}
                    </span>
                    <span style={{ fontSize: "15px", color: "#8e8e9c" }}>
                      {copy.About.FluidAI}
                    </span>
                    <span
                      style={{
                        fontSize: "15px",
                        lineHeight: "1.6",
                        color: "#b4b4c2",
                      }}
                    >
                      {copy.About.ChatInterfacesJavaScriptSDKsAndMCP}
                    </span>
                  </div>
                </li>
                <li
                  style={{
                    flex: "0 0 min(500px, 86%)",
                    scrollSnapAlign: "start",
                    display: "flex",
                    flexDirection: "column",
                    gap: "22px",
                  }}
                >
                  <span
                    aria-hidden={"true"}
                    style={{
                      width: "15px",
                      height: "15px",
                      borderRadius: "50%",
                      background: "#0b0b10",
                      border: "2px solid rgba(255, 255, 255, 0.4)",
                    }}
                  />
                  <div
                    style={{
                      padding: "30px",
                      borderRadius: "24px",
                      background: "#0b0b10",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "14px",
                      minHeight: "260px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: "13px",
                        color: "#8e8e9c",
                      }}
                    >
                      {copy.About.item2023END}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--disp)",
                        fontSize: "30px",
                        fontWeight: "600",
                        letterSpacing: "-0.03em",
                        lineHeight: "1.1",
                      }}
                    >
                      {copy.About.FreelanceWebDeveloper}
                    </span>
                    <span style={{ fontSize: "15px", color: "#8e8e9c" }}>
                      {copy.About.Independent}
                    </span>
                    <span
                      style={{
                        fontSize: "15px",
                        lineHeight: "1.6",
                        color: "#b4b4c2",
                      }}
                    >
                      {copy.About.ResponsiveWebsitesForClientsWorkin}
                    </span>
                  </div>
                </li>
                <li
                  style={{
                    flex: "0 0 min(500px, 86%)",
                    scrollSnapAlign: "start",
                    display: "flex",
                    flexDirection: "column",
                    gap: "22px",
                  }}
                >
                  <span
                    aria-hidden={"true"}
                    style={{
                      width: "15px",
                      height: "15px",
                      borderRadius: "50%",
                      background: "#0b0b10",
                      border: "2px solid rgba(255, 255, 255, 0.4)",
                    }}
                  />
                  <div
                    style={{
                      padding: "30px",
                      borderRadius: "24px",
                      background: "#0b0b10",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "14px",
                      minHeight: "260px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: "13px",
                        color: "#8e8e9c",
                      }}
                    >
                      {copy.About.YEARYEAR}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--disp)",
                        fontSize: "30px",
                        fontWeight: "600",
                        letterSpacing: "-0.03em",
                        lineHeight: "1.1",
                      }}
                    >
                      {copy.About.YOURDEGREE}
                    </span>
                    <span style={{ fontSize: "15px", color: "#8e8e9c" }}>
                      {copy.About.YOURCOLLEGE}
                    </span>
                    <span
                      style={{
                        fontSize: "15px",
                        lineHeight: "1.6",
                        color: "#b4b4c2",
                      }}
                    >
                      {copy.About.EducationWith200DataStructuresAlgo}
                    </span>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export function Skills({ v }) {
  return (
    <>
      <section
        id={"skills"}
        style={{
          background: "#ecebe6",
          color: "#0a0a0d",
          padding: "clamp(96px, 11vw, 160px) var(--pad)",
          borderRadius: "clamp(28px, 4vw, 48px)",
          scrollMarginTop: "60px",
        }}
      >
        <div
          style={{
            maxWidth: "1312px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "56px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "32px",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "20px" }}
            >
              <span
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#55555f",
                }}
              >
                {copy.Skills.item02Skills}
              </span>
              <h2
                className={"reveal-mask"}
                style={{
                  margin: "0",
                  fontFamily: "var(--disp)",
                  fontWeight: "700",
                  fontSize: "clamp(56px, 9vw, 132px)",
                  lineHeight: "0.88",
                  letterSpacing: "-0.05em",
                }}
              >
                {copy.Skills.Skills}
                <span style={{ color: "#0c8e99" }}>{copy.Skills.symbol}</span>
              </h2>
            </div>
            <p
              style={{
                margin: "0",
                maxWidth: "380px",
                fontSize: "17px",
                lineHeight: "1.6",
                color: "#55555f",
              }}
            >
              {copy.Skills.TechnicalDepthAcrossTheStackAndThe}
            </p>
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: "13px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#086f78",
              }}
            >
              {copy.Skills.NeuralMapHowMyWorkConnects}
            </span>
            <div
              className={v.mapClass}
              onWheel={v.mapWheel}
              style={{
                position: "relative",
                borderRadius: "28px",
                overflow: "hidden",
                background: "#0a0a0d",
                height: "640px",
              }}
            >
              <canvas
                data-scene={"eco"}
                ref={v.ecoRef}
                data-cursor-label={"Explore"}
                role={"img"}
                aria-label={copy.Skills.Interactive3DMapConnectingShivamSP}
                style={{
                  position: "absolute",
                  inset: "0",
                  width: "100%",
                  height: "100%",
                  display: "block",
                }}
              />
              <div
                className={"eco-info"}
                style={{
                  position: "absolute",
                  top: "24px",
                  left: "24px",
                  width: "min(340px, calc(100% - 48px))",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  padding: "18px 20px",
                  borderRadius: "18px",
                  background: "rgba(10, 10, 13, 0.72)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  pointerEvents: "none",
                  color: "#ececf1",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#2ee6f6",
                  }}
                >
                  {v.ecoKind}
                </span>
                <span
                  className={"eco-name"}
                  style={{
                    fontFamily: "var(--disp)",
                    fontSize: "28px",
                    fontWeight: "600",
                    letterSpacing: "-0.03em",
                    lineHeight: "1.05",
                  }}
                >
                  {v.ecoName}
                </span>
                <span
                  className={"eco-desc"}
                  style={{
                    fontSize: "14px",
                    lineHeight: "1.55",
                    color: "#b4b4c2",
                  }}
                >
                  {v.ecoDesc}
                </span>
              </div>
              <button
                type={"button"}
                className={"dock-btn  eco-full-btn"}
                onClick={v.toggleMap}
                style={{
                  position: "absolute",
                  top: "24px",
                  right: "24px",
                  background: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                }}
              >
                {v.mapLabel}
              </button>
              <div
                className={"eco-legend"}
                style={{
                  position: "absolute",
                  left: "24px",
                  bottom: "22px",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px 20px",
                  pointerEvents: "none",
                  fontSize: "13px",
                  color: "#b4b4c2",
                }}
              >
                <span
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <span
                    aria-hidden={"true"}
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      background: "#2ee6f6",
                    }}
                  />
                  {copy.Skills.FeaturedProject}
                </span>
                <span
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <span
                    aria-hidden={"true"}
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: "#9fe9ef",
                    }}
                  />
                  {copy.Skills.Project}
                </span>
                <span
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <span
                    aria-hidden={"true"}
                    style={{
                      width: "9px",
                      height: "9px",
                      borderRadius: "50%",
                      background: "#f3e6d2",
                    }}
                  />
                  {copy.Skills.Role}
                </span>
                <span
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <span
                    aria-hidden={"true"}
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "#c9ccd6",
                    }}
                  />
                  {copy.Skills.Technology}
                </span>
              </div>
            </div>
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: "13px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#086f78",
              }}
            >
              {copy.Skills.TechnicalSkills}
            </span>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat( auto-fit, minmax(min(260px, 100%), 1fr) )",
                gap: "14px",
              }}
            >
              <div
                className={"reveal"}
                style={{
                  padding: "28px",
                  borderRadius: "24px",
                  background: "#f7f6f2",
                  border: "1px solid rgba(10, 10, 13, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "22px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#55555f",
                  }}
                >
                  {copy.Skills.FrontEnd}
                </span>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    fontFamily: "var(--disp)",
                    fontSize: "26px",
                    fontWeight: "500",
                    letterSpacing: "-0.025em",
                    lineHeight: "1.15",
                  }}
                >
                  <span>{copy.Skills.React}</span>
                  <span>{copy.Skills.NextJs}</span>
                  <span>{copy.Skills.ThreeJs}</span>
                  <span>{copy.Skills.TailwindCSS}</span>
                  <span>{copy.Skills.Redux}</span>
                </div>
              </div>
              <div
                className={"reveal"}
                style={{
                  padding: "28px",
                  borderRadius: "24px",
                  background: "#f7f6f2",
                  border: "1px solid rgba(10, 10, 13, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "22px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#55555f",
                  }}
                >
                  {copy.Skills.BackEndData}
                </span>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    fontFamily: "var(--disp)",
                    fontSize: "26px",
                    fontWeight: "500",
                    letterSpacing: "-0.025em",
                    lineHeight: "1.15",
                  }}
                >
                  <span>{copy.Skills.NodeJs}</span>
                  <span>{copy.Skills.Supabase}</span>
                  <span>{copy.Skills.PostgreSQL}</span>
                  <span>{copy.Skills.MongoDB}</span>
                </div>
              </div>
              <div
                className={"reveal"}
                style={{
                  padding: "28px",
                  borderRadius: "24px",
                  background: "#f7f6f2",
                  border: "1px solid rgba(10, 10, 13, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "22px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#55555f",
                  }}
                >
                  {copy.Skills.GenAIRealTime}
                </span>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    fontFamily: "var(--disp)",
                    fontSize: "26px",
                    fontWeight: "500",
                    letterSpacing: "-0.025em",
                    lineHeight: "1.15",
                  }}
                >
                  <span>{copy.Skills.ModelContextProtocol}</span>
                  <span>{copy.Skills.ServerSentEvents}</span>
                  <span>{copy.Skills.MediaPipe}</span>
                  <span>{copy.Skills.Mermaid}</span>
                </div>
              </div>
              <div
                className={"reveal"}
                style={{
                  padding: "28px",
                  borderRadius: "24px",
                  background: "#f7f6f2",
                  border: "1px solid rgba(10, 10, 13, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "22px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#55555f",
                  }}
                >
                  {copy.Skills.Languages}
                </span>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    fontFamily: "var(--disp)",
                    fontSize: "26px",
                    fontWeight: "500",
                    letterSpacing: "-0.025em",
                    lineHeight: "1.15",
                  }}
                >
                  <span>{copy.Skills.JavaScript}</span>
                  <span>{copy.Skills.TypeScript}</span>
                  <span>{copy.Skills.Java}</span>
                  <span>{copy.Skills.HTMLCSS}</span>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: "13px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#086f78",
              }}
            >
              {copy.Skills.SoftSkills}
            </span>
            <ul
              className={"reveal"}
              style={{
                margin: "0",
                padding: "0",
                listStyle: "none",
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >
              <li
                className={"soft"}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "18px 28px",
                  borderRadius: "999px",
                  border: "1px solid rgba(10, 10, 13, 0.18)",
                  fontFamily: "var(--disp)",
                  fontSize: "clamp(22px, 2.4vw, 34px)",
                  fontWeight: "500",
                  letterSpacing: "-0.03em",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0",
                    color: "#086f78",
                  }}
                >
                  {copy.Skills.item01}
                </span>
                {copy.Skills.Teamwork}
              </li>
              <li
                className={"soft"}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "18px 28px",
                  borderRadius: "999px",
                  border: "1px solid rgba(10, 10, 13, 0.18)",
                  fontFamily: "var(--disp)",
                  fontSize: "clamp(22px, 2.4vw, 34px)",
                  fontWeight: "500",
                  letterSpacing: "-0.03em",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0",
                    color: "#086f78",
                  }}
                >
                  {copy.Skills.item02}
                </span>
                {copy.Skills.Communication}
              </li>
              <li
                className={"soft"}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "18px 28px",
                  borderRadius: "999px",
                  border: "1px solid rgba(10, 10, 13, 0.18)",
                  fontFamily: "var(--disp)",
                  fontSize: "clamp(22px, 2.4vw, 34px)",
                  fontWeight: "500",
                  letterSpacing: "-0.03em",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0",
                    color: "#086f78",
                  }}
                >
                  {copy.Skills.item03}
                </span>
                {copy.Skills.Creativity}
              </li>
              <li
                className={"soft"}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "18px 28px",
                  borderRadius: "999px",
                  border: "1px solid rgba(10, 10, 13, 0.18)",
                  fontFamily: "var(--disp)",
                  fontSize: "clamp(22px, 2.4vw, 34px)",
                  fontWeight: "500",
                  letterSpacing: "-0.03em",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0",
                    color: "#086f78",
                  }}
                >
                  {copy.Skills.item04}
                </span>
                {copy.Skills.ProblemSolving}
              </li>
              <li
                className={"soft"}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "18px 28px",
                  borderRadius: "999px",
                  border: "1px solid rgba(10, 10, 13, 0.18)",
                  fontFamily: "var(--disp)",
                  fontSize: "clamp(22px, 2.4vw, 34px)",
                  fontWeight: "500",
                  letterSpacing: "-0.03em",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0",
                    color: "#086f78",
                  }}
                >
                  {copy.Skills.item05}
                </span>
                {copy.Skills.ProjectManagement}
              </li>
            </ul>
          </div>
          <div
            className={"reveal"}
            style={{
              padding: "clamp(24px, 3vw, 36px)",
              borderRadius: "28px",
              background: "#0a0a0d",
              color: "#ececf1",
              display: "flex",
              flexWrap: "wrap",
              gap: "36px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                flex: "1 1 240px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#8e8e9c",
                }}
              >
                {copy.Skills.OnGitHub}
              </span>
              <span
                style={{
                  fontFamily: "var(--disp)",
                  fontWeight: "600",
                  fontSize: "60px",
                  letterSpacing: "-0.05em",
                  lineHeight: "1",
                }}
              >
                {copy.Skills.item28}
                <span
                  style={{
                    fontSize: "20px",
                    fontWeight: "500",
                    letterSpacing: "-0.02em",
                    color: "#b4b4c2",
                  }}
                >
                  {copy.Skills.publicRepositories}
                </span>
              </span>
            </div>
            <div
              style={{
                flex: "2 1 400px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <div
                role={"img"}
                aria-label={copy.Skills.RepositoriesByMainLanguageJavaScri}
                style={{
                  display: "flex",
                  height: "14px",
                  borderRadius: "999px",
                  overflow: "hidden",
                  gap: "3px",
                }}
              >
                <span style={{ flex: "19", background: "#2ee6f6" }} />
                <span style={{ flex: "4", background: "#1a8f99" }} />
                <span style={{ flex: "2", background: "#4b5563" }} />
                <span style={{ flex: "2", background: "#ececf1" }} />
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px 28px",
                  fontSize: "14px",
                  color: "#b4b4c2",
                }}
              >
                <span
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <span
                    aria-hidden={"true"}
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "3px",
                      background: "#2ee6f6",
                    }}
                  />
                  {copy.Skills.JavaScript19}
                </span>
                <span
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <span
                    aria-hidden={"true"}
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "3px",
                      background: "#1a8f99",
                    }}
                  />
                  {copy.Skills.HTML4}
                </span>
                <span
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <span
                    aria-hidden={"true"}
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "3px",
                      background: "#4b5563",
                    }}
                  />
                  {copy.Skills.CSS2}
                </span>
                <span
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <span
                    aria-hidden={"true"}
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "3px",
                      background: "#ececf1",
                    }}
                  />
                  {copy.Skills.TypeScript2}
                </span>
              </div>
            </div>
            <a
              className={"btn-ghost"}
              href={links.github}
              target={"_blank"}
              rel={"noopener noreferrer"}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                height: "52px",
                padding: "0 24px",
                borderRadius: "999px",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "#ececf1",
                fontWeight: "500",
                fontSize: "15px",
              }}
            >
              {copy.Skills.GitHubProfile}
              <span aria-hidden={"true"}>{copy.Skills.symbol2}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
export function Projects({ v }) {
  return (
    <>
      <section
        id={"projects"}
        style={{ background: "#060608", scrollMarginTop: "0" }}
      >
        <div data-pin={""} style={{ position: "relative", height: v.pinH }}>
          <div
            data-pin-panel={""}
            style={{
              position: "sticky",
              top: "var(--navh)",
              minHeight: "520px",
              overflow: "hidden",
              background:
                "radial-gradient( 70% 70% at 68% 46%, #12131b 0%, #08080b 55%, #060608 100% )",
              height: v.panelH,
            }}
          >
            <canvas
              data-scene={"show"}
              ref={v.showRef}
              data-cursor-label={"Drag"}
              role={"img"}
              aria-label={copy.Projects.item3DStoryOfMyProjectsALaptopOpensAnd}
              style={{
                position: "absolute",
                inset: "0",
                width: "100%",
                height: "100%",
                display: "block",
              }}
            />
            <div
              className={"pin-head"}
              style={{
                position: "absolute",
                top: "24px",
                left: "var(--pad)",
                right: "var(--pad)",
                display: "flex",
                justifyContent: "space-between",
                gap: "16px",
                pointerEvents: "none",
                fontFamily: "var(--mono)",
                fontSize: "12px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#b4b4c2",
              }}
            >
              <span>{copy.Projects.item03Projects}</span>
              <span className={"hide-sm"}>
                {copy.Projects.ScrollToPlayScrollUpToRewindDragTo}
              </span>
              <span>
                <span style={{ color: "#2ee6f6" }}>{v.counter}</span>
                {copy.Projects.item03}
              </span>
            </div>
            <div className={"pin-text"}>
              <div
                className={"blk"}
                inert={v.b0.pe === "none"}
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: "26px",
                  opacity: v.b0.op,
                  transform: "translateY(" + v.b0.ty + "px)",
                  pointerEvents: v.b0.pe,
                }}
              >
                <h2
                  className={"pin-title"}
                  style={{
                    margin: "0",
                    fontFamily: "var(--disp)",
                    fontWeight: "700",
                    fontSize: "clamp(52px, 5.6vw, 84px)",
                    lineHeight: "0.9",
                    letterSpacing: "-0.05em",
                  }}
                >
                  {copy.Projects.ThingsIVeBuilt}
                  <span style={{ color: "#2ee6f6" }}>
                    {copy.Projects.symbol}
                  </span>
                </h2>
                <p
                  className={"pin-desc"}
                  style={{
                    margin: "0",
                    fontSize: "17px",
                    lineHeight: "1.6",
                    color: "#b4b4c2",
                    maxWidth: "400px",
                  }}
                >
                  {copy.Projects.ScrollHereTheLaptopOpensAndEachPro}
                </p>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#8e8e9c",
                  }}
                >
                  <span
                    aria-hidden={"true"}
                    style={{
                      position: "relative",
                      display: "block",
                      width: "1px",
                      height: "32px",
                      background: "rgba(255, 255, 255, 0.14)",
                      overflow: "hidden",
                    }}
                  >
                    <span
                      className={"cue"}
                      style={{
                        position: "absolute",
                        left: "0",
                        top: "0",
                        width: "1px",
                        height: "40%",
                        background: "#2ee6f6",
                      }}
                    />
                  </span>
                  {copy.Projects.Scroll}
                </span>
              </div>
              <div
                className={"blk"}
                inert={v.b1.pe === "none"}
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: "22px",
                  opacity: v.b1.op,
                  transform: "translateY(" + v.b1.ty + "px)",
                  pointerEvents: v.b1.pe,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#8e8e9c",
                  }}
                >
                  <span style={{ color: "#2ee6f6" }}>
                    {copy.Projects.item01}
                  </span>
                  <span
                    aria-hidden={"true"}
                    style={{
                      width: "32px",
                      height: "1px",
                      background: "rgba(255, 255, 255, 0.2)",
                    }}
                  />
                  <span>{copy.Projects.HealthcareProduct}</span>
                </div>
                <h3
                  className={"pin-title"}
                  style={{
                    margin: "0",
                    fontFamily: "var(--disp)",
                    fontWeight: "600",
                    fontSize: "clamp(44px, 4.8vw, 72px)",
                    lineHeight: "0.95",
                    letterSpacing: "-0.045em",
                  }}
                >
                  {copy.Projects.PhysioFlow}
                </h3>
                <p
                  className={"pin-desc"}
                  style={{
                    margin: "0",
                    fontSize: "17px",
                    lineHeight: "1.6",
                    color: "#b4b4c2",
                    textWrap: "pretty",
                  }}
                >
                  {copy.Projects.APhysiotherapyWorkspaceWithA3DAnat}
                </p>
                <div
                  className={"hide-sm"}
                  style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
                >
                  <span
                    className={"chip"}
                    style={{
                      padding: "7px 12px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      fontFamily: "var(--mono)",
                      fontSize: "12px",
                      color: "#b4b4c2",
                    }}
                  >
                    {copy.Projects.NextJs}
                  </span>
                  <span
                    className={"chip"}
                    style={{
                      padding: "7px 12px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      fontFamily: "var(--mono)",
                      fontSize: "12px",
                      color: "#b4b4c2",
                    }}
                  >
                    {copy.Projects.Supabase}
                  </span>
                  <span
                    className={"chip"}
                    style={{
                      padding: "7px 12px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      fontFamily: "var(--mono)",
                      fontSize: "12px",
                      color: "#b4b4c2",
                    }}
                  >
                    {copy.Projects.ThreeJs}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "22px",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    type={"button"}
                    className={"case-btn"}
                    onClick={v.openPhysio}
                    data-cursor-label={"Explore"}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      height: "50px",
                      padding: "0 22px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255, 255, 255, 0.22)",
                      background: "rgba(255, 255, 255, 0.04)",
                      color: "#ececf1",
                      font: '600 15px "Inter", system-ui, sans-serif',
                      cursor: "pointer",
                    }}
                  >
                    {copy.Projects.CaseStudy}
                    <span aria-hidden={"true"}>{copy.Projects.symbol2}</span>
                  </button>
                  <a
                    className={"live-btn"}
                    href={links.physioDemo}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      height: "50px",
                      padding: "0 22px",
                      borderRadius: "999px",
                      background: "#2ee6f6",
                      color: "#041014",
                      fontWeight: "600",
                      fontSize: "15px",
                    }}
                  >
                    {copy.Projects.LiveDemo}
                    <span aria-hidden={"true"}>{copy.Projects.symbol3}</span>
                  </a>
                  <a
                    className={"u-link pin-src"}
                    href={links.physioSource}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{ fontSize: "15px", fontWeight: "500" }}
                  >
                    {copy.Projects.SourceCode}
                  </a>
                </div>
              </div>
              <div
                className={"blk"}
                inert={v.b2.pe === "none"}
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: "22px",
                  opacity: v.b2.op,
                  transform: "translateY(" + v.b2.ty + "px)",
                  pointerEvents: v.b2.pe,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#8e8e9c",
                  }}
                >
                  <span style={{ color: "#2ee6f6" }}>
                    {copy.Projects.item02}
                  </span>
                  <span
                    aria-hidden={"true"}
                    style={{
                      width: "32px",
                      height: "1px",
                      background: "rgba(255, 255, 255, 0.2)",
                    }}
                  />
                  <span>{copy.Projects.MovementInteractive}</span>
                </div>
                <h3
                  className={"pin-title"}
                  style={{
                    margin: "0",
                    fontFamily: "var(--disp)",
                    fontWeight: "600",
                    fontSize: "clamp(44px, 4.8vw, 72px)",
                    lineHeight: "0.95",
                    letterSpacing: "-0.045em",
                  }}
                >
                  {copy.Projects.CalisthenicsAthleteOS}
                </h3>
                <p
                  className={"pin-desc"}
                  style={{
                    margin: "0",
                    fontSize: "17px",
                    lineHeight: "1.6",
                    color: "#b4b4c2",
                    textWrap: "pretty",
                  }}
                >
                  {copy.Projects.GuidedWorkoutsSkillProgressionAndA}
                </p>
                <div
                  className={"hide-sm"}
                  style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
                >
                  <span
                    className={"chip"}
                    style={{
                      padding: "7px 12px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      fontFamily: "var(--mono)",
                      fontSize: "12px",
                      color: "#b4b4c2",
                    }}
                  >
                    {copy.Projects.NextJs}
                  </span>
                  <span
                    className={"chip"}
                    style={{
                      padding: "7px 12px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      fontFamily: "var(--mono)",
                      fontSize: "12px",
                      color: "#b4b4c2",
                    }}
                  >
                    {copy.Projects.MediaPipe}
                  </span>
                  <span
                    className={"chip"}
                    style={{
                      padding: "7px 12px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      fontFamily: "var(--mono)",
                      fontSize: "12px",
                      color: "#b4b4c2",
                    }}
                  >
                    {copy.Projects.PostgreSQL}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "22px",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    type={"button"}
                    className={"case-btn"}
                    onClick={v.openAthlete}
                    data-cursor-label={"Explore"}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      height: "50px",
                      padding: "0 22px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255, 255, 255, 0.22)",
                      background: "rgba(255, 255, 255, 0.04)",
                      color: "#ececf1",
                      font: '600 15px "Inter", system-ui, sans-serif',
                      cursor: "pointer",
                    }}
                  >
                    {copy.Projects.CaseStudy}
                    <span aria-hidden={"true"}>{copy.Projects.symbol2}</span>
                  </button>
                  <a
                    className={"live-btn"}
                    href={links.athleteDemo}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      height: "50px",
                      padding: "0 22px",
                      borderRadius: "999px",
                      background: "#2ee6f6",
                      color: "#041014",
                      fontWeight: "600",
                      fontSize: "15px",
                    }}
                  >
                    {copy.Projects.LiveDemo}
                    <span aria-hidden={"true"}>{copy.Projects.symbol3}</span>
                  </a>
                  <a
                    className={"u-link pin-src"}
                    href={links.athleteSource}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{ fontSize: "15px", fontWeight: "500" }}
                  >
                    {copy.Projects.SourceCode}
                  </a>
                </div>
              </div>
              <div
                className={"blk"}
                inert={v.b3.pe === "none"}
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: "22px",
                  opacity: v.b3.op,
                  transform: "translateY(" + v.b3.ty + "px)",
                  pointerEvents: v.b3.pe,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#8e8e9c",
                  }}
                >
                  <span style={{ color: "#2ee6f6" }}>
                    {copy.Projects.item032}
                  </span>
                  <span
                    aria-hidden={"true"}
                    style={{
                      width: "32px",
                      height: "1px",
                      background: "rgba(255, 255, 255, 0.2)",
                    }}
                  />
                  <span>{copy.Projects.GenerativeAIFluidAI}</span>
                </div>
                <h3
                  className={"pin-title"}
                  style={{
                    margin: "0",
                    fontFamily: "var(--disp)",
                    fontWeight: "600",
                    fontSize: "clamp(44px, 4.8vw, 72px)",
                    lineHeight: "0.95",
                    letterSpacing: "-0.045em",
                  }}
                >
                  {copy.Projects.FluidGPTIntegrations}
                </h3>
                <p
                  className={"pin-desc"}
                  style={{
                    margin: "0",
                    fontSize: "17px",
                    lineHeight: "1.6",
                    color: "#b4b4c2",
                    textWrap: "pretty",
                  }}
                >
                  {copy.Projects.ConnectingAgentsToEnterpriseDataAn}
                </p>
                <div
                  className={"hide-sm"}
                  style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
                >
                  <span
                    className={"chip"}
                    style={{
                      padding: "7px 12px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      fontFamily: "var(--mono)",
                      fontSize: "12px",
                      color: "#b4b4c2",
                    }}
                  >
                    {copy.Projects.MCP}
                  </span>
                  <span
                    className={"chip"}
                    style={{
                      padding: "7px 12px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      fontFamily: "var(--mono)",
                      fontSize: "12px",
                      color: "#b4b4c2",
                    }}
                  >
                    {copy.Projects.JavaScript}
                  </span>
                  <span
                    className={"chip"}
                    style={{
                      padding: "7px 12px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      fontFamily: "var(--mono)",
                      fontSize: "12px",
                      color: "#b4b4c2",
                    }}
                  >
                    {copy.Projects.SSE}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "22px",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    type={"button"}
                    className={"case-btn"}
                    onClick={v.openFluid}
                    data-cursor-label={"Explore"}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      height: "50px",
                      padding: "0 22px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255, 255, 255, 0.22)",
                      background: "rgba(255, 255, 255, 0.04)",
                      color: "#ececf1",
                      font: '600 15px "Inter", system-ui, sans-serif',
                      cursor: "pointer",
                    }}
                  >
                    {copy.Projects.CaseStudy}
                    <span aria-hidden={"true"}>{copy.Projects.symbol2}</span>
                  </button>
                  <a
                    className={"live-btn"}
                    href={links.fluidDemo}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      height: "50px",
                      padding: "0 22px",
                      borderRadius: "999px",
                      background: "#2ee6f6",
                      color: "#041014",
                      fontWeight: "600",
                      fontSize: "15px",
                    }}
                  >
                    {copy.Projects.LiveDemo}
                    <span aria-hidden={"true"}>{copy.Projects.symbol3}</span>
                  </a>
                  <a
                    className={"u-link pin-src"}
                    href={links.fluidCase}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{ fontSize: "15px", fontWeight: "500" }}
                  >
                    {copy.Projects.CaseStudy2}
                  </a>
                </div>
              </div>
              <div
                className={"blk"}
                inert={v.b4.pe === "none"}
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: "24px",
                  opacity: v.b4.op,
                  transform: "translateY(" + v.b4.ty + "px)",
                  pointerEvents: v.b4.pe,
                }}
              >
                <h3
                  className={"pin-title"}
                  style={{
                    margin: "0",
                    fontFamily: "var(--disp)",
                    fontWeight: "700",
                    fontSize: "clamp(44px, 4.8vw, 72px)",
                    lineHeight: "0.92",
                    letterSpacing: "-0.045em",
                  }}
                >
                  {copy.Projects.ThatSTheHighlights}
                  <span style={{ color: "#2ee6f6" }}>
                    {copy.Projects.symbol}
                  </span>
                </h3>
                <p
                  className={"pin-desc"}
                  style={{
                    margin: "0",
                    fontSize: "17px",
                    lineHeight: "1.6",
                    color: "#b4b4c2",
                    maxWidth: "400px",
                  }}
                >
                  {copy.Projects.SixMoreBuildsBelowStorefrontsPlaye}
                </p>
                <a
                  className={"u-link"}
                  href={copy.Projects.MoreProjects}
                  style={{
                    alignSelf: "flex-start",
                    color: "#2ee6f6",
                    fontWeight: "500",
                    fontSize: "16px",
                  }}
                >
                  {copy.Projects.BrowseMoreProjects}
                </a>
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: "var(--pad)",
                right: "var(--pad)",
                bottom: "16px",
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: "16px",
                pointerEvents: "none",
              }}
            >
              <button
                type={"button"}
                onClick={v.jump1}
                aria-label={copy.Projects.GoToProject1PhysioFlow}
                style={{
                  pointerEvents: "auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  padding: "12px 0 4px",
                  minHeight: "44px",
                  border: "0",
                  background: "transparent",
                  textAlign: "left",
                  cursor: "pointer",
                  font: "inherit",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    gap: "10px",
                    fontSize: "13px",
                    fontWeight: "500",
                    color: v.r1.c,
                  }}
                >
                  <span style={{ fontFamily: "var(--mono)", fontSize: "12px" }}>
                    {copy.Projects.item01}
                  </span>
                  <span className={"hide-sm"}>{copy.Projects.PhysioFlow}</span>
                </span>
                <span
                  style={{
                    display: "block",
                    width: "100%",
                    height: "2px",
                    background: "rgba(255, 255, 255, 0.12)",
                    borderRadius: "2px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    className={"rail-fill"}
                    style={{
                      display: "block",
                      height: "100%",
                      background: "#2ee6f6",
                      width: v.r1.w + "%",
                    }}
                  />
                </span>
              </button>
              <button
                type={"button"}
                onClick={v.jump2}
                aria-label={copy.Projects.GoToProject2CalisthenicsAthleteOS}
                style={{
                  pointerEvents: "auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  padding: "12px 0 4px",
                  minHeight: "44px",
                  border: "0",
                  background: "transparent",
                  textAlign: "left",
                  cursor: "pointer",
                  font: "inherit",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    gap: "10px",
                    fontSize: "13px",
                    fontWeight: "500",
                    color: v.r2.c,
                  }}
                >
                  <span style={{ fontFamily: "var(--mono)", fontSize: "12px" }}>
                    {copy.Projects.item02}
                  </span>
                  <span className={"hide-sm"}>
                    {copy.Projects.CalisthenicsAthleteOS}
                  </span>
                </span>
                <span
                  style={{
                    display: "block",
                    width: "100%",
                    height: "2px",
                    background: "rgba(255, 255, 255, 0.12)",
                    borderRadius: "2px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    className={"rail-fill"}
                    style={{
                      display: "block",
                      height: "100%",
                      background: "#2ee6f6",
                      width: v.r2.w + "%",
                    }}
                  />
                </span>
              </button>
              <button
                type={"button"}
                onClick={v.jump3}
                aria-label={copy.Projects.GoToProject3FluidGPTIntegrations}
                style={{
                  pointerEvents: "auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  padding: "12px 0 4px",
                  minHeight: "44px",
                  border: "0",
                  background: "transparent",
                  textAlign: "left",
                  cursor: "pointer",
                  font: "inherit",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    gap: "10px",
                    fontSize: "13px",
                    fontWeight: "500",
                    color: v.r3.c,
                  }}
                >
                  <span style={{ fontFamily: "var(--mono)", fontSize: "12px" }}>
                    {copy.Projects.item032}
                  </span>
                  <span className={"hide-sm"}>
                    {copy.Projects.FluidGPTIntegrations}
                  </span>
                </span>
                <span
                  style={{
                    display: "block",
                    width: "100%",
                    height: "2px",
                    background: "rgba(255, 255, 255, 0.12)",
                    borderRadius: "2px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    className={"rail-fill"}
                    style={{
                      display: "block",
                      height: "100%",
                      background: "#2ee6f6",
                      width: v.r3.w + "%",
                    }}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
        <div
          id={"more-projects"}
          style={{
            padding:
              "clamp(96px, 10vw, 144px) var(--pad) clamp(96px, 11vw, 160px)",
            scrollMarginTop: "60px",
          }}
        >
          <div
            style={{
              maxWidth: "1312px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "48px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: "32px",
                flexWrap: "wrap",
              }}
            >
              <h2
                className={"reveal-mask"}
                style={{
                  margin: "0",
                  fontFamily: "var(--disp)",
                  fontWeight: "600",
                  fontSize: "clamp(42px, 5.4vw, 80px)",
                  lineHeight: "0.95",
                  letterSpacing: "-0.045em",
                }}
              >
                {copy.Projects.MoreProjects2}
              </h2>
              <p
                style={{
                  margin: "0",
                  maxWidth: "360px",
                  color: "#b4b4c2",
                  fontSize: "16px",
                }}
              >
                {copy.Projects.EveryProjectOpensItsLiveDemoInANew}
              </p>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat( auto-fit, minmax(min(360px, 100%), 1fr) )",
                gap: "16px",
              }}
            >
              <article
                className={"arc-card reveal"}
                data-cursor-label={"View"}
                style={{
                  padding: "30px",
                  borderRadius: "26px",
                  background: "#0b0b10",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  minHeight: "290px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#2ee6f6",
                  }}
                >
                  {copy.Projects.item04WebApp}
                </span>
                <h3
                  className={"arc-name"}
                  style={{
                    margin: "0",
                    fontFamily: "var(--disp)",
                    fontWeight: "600",
                    fontSize: "32px",
                    letterSpacing: "-0.035em",
                    lineHeight: "1.05",
                  }}
                >
                  {copy.Projects.NykaaClone}
                </h3>
                <p
                  style={{
                    margin: "0",
                    color: "#b4b4c2",
                    fontSize: "15px",
                    lineHeight: "1.6",
                    flex: "1",
                  }}
                >
                  {copy.Projects.ACollaborativeStorefrontForBrowsin}
                </p>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.Projects.HTMLCSSJavaScript}
                </span>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    paddingTop: "16px",
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <a
                    className={"live-btn"}
                    href={links.nykaaDemo}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      height: "44px",
                      padding: "0 18px",
                      borderRadius: "999px",
                      background: "#2ee6f6",
                      color: "#041014",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    {copy.Projects.LiveDemo}
                    <span aria-hidden={"true"}>{copy.Projects.symbol3}</span>
                  </a>
                  <a
                    className={"u-link"}
                    href={links.nykaaCode}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{ fontSize: "14px" }}
                  >
                    {copy.Projects.Code}
                  </a>
                </div>
              </article>
              <article
                className={"arc-card reveal"}
                data-cursor-label={"View"}
                style={{
                  padding: "30px",
                  borderRadius: "26px",
                  background: "#0b0b10",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  minHeight: "290px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#2ee6f6",
                  }}
                >
                  {copy.Projects.item05Interactive}
                </span>
                <h3
                  className={"arc-name"}
                  style={{
                    margin: "0",
                    fontFamily: "var(--disp)",
                    fontWeight: "600",
                    fontSize: "32px",
                    letterSpacing: "-0.035em",
                    lineHeight: "1.05",
                  }}
                >
                  {copy.Projects.HypergroVideoPlayer}
                </h3>
                <p
                  style={{
                    margin: "0",
                    color: "#b4b4c2",
                    fontSize: "15px",
                    lineHeight: "1.6",
                    flex: "1",
                  }}
                >
                  {copy.Projects.ACustomizableVideoPlayerWithIntera}
                </p>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.Projects.ReactTypeScriptRedux}
                </span>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    paddingTop: "16px",
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <a
                    className={"live-btn"}
                    href={links.hypergroDemo}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      height: "44px",
                      padding: "0 18px",
                      borderRadius: "999px",
                      background: "#2ee6f6",
                      color: "#041014",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    {copy.Projects.LiveDemo}
                    <span aria-hidden={"true"}>{copy.Projects.symbol3}</span>
                  </a>
                  <a
                    className={"u-link"}
                    href={links.hypergroCode}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{ fontSize: "14px" }}
                  >
                    {copy.Projects.Code}
                  </a>
                </div>
              </article>
              <article
                className={"arc-card reveal"}
                data-cursor-label={"View"}
                style={{
                  padding: "30px",
                  borderRadius: "26px",
                  background: "#0b0b10",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  minHeight: "290px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#2ee6f6",
                  }}
                >
                  {copy.Projects.item06WebApp}
                </span>
                <h3
                  className={"arc-name"}
                  style={{
                    margin: "0",
                    fontFamily: "var(--disp)",
                    fontWeight: "600",
                    fontSize: "32px",
                    letterSpacing: "-0.035em",
                    lineHeight: "1.05",
                  }}
                >
                  {copy.Projects.CityWeatherForecast}
                </h3>
                <p
                  style={{
                    margin: "0",
                    color: "#b4b4c2",
                    fontSize: "15px",
                    lineHeight: "1.6",
                    flex: "1",
                  }}
                >
                  {copy.Projects.ChooseACityAndExploreItsThreeDayFo}
                </p>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.Projects.React}
                </span>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    paddingTop: "16px",
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <a
                    className={"live-btn"}
                    href={links.weatherDemo}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      height: "44px",
                      padding: "0 18px",
                      borderRadius: "999px",
                      background: "#2ee6f6",
                      color: "#041014",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    {copy.Projects.LiveDemo}
                    <span aria-hidden={"true"}>{copy.Projects.symbol3}</span>
                  </a>
                  <a
                    className={"u-link"}
                    href={links.weatherCode}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{ fontSize: "14px" }}
                  >
                    {copy.Projects.Code}
                  </a>
                </div>
              </article>
              <article
                className={"arc-card reveal"}
                data-cursor-label={"View"}
                style={{
                  padding: "30px",
                  borderRadius: "26px",
                  background: "#0b0b10",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  minHeight: "290px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#2ee6f6",
                  }}
                >
                  {copy.Projects.item07WebApp}
                </span>
                <h3
                  className={"arc-name"}
                  style={{
                    margin: "0",
                    fontFamily: "var(--disp)",
                    fontWeight: "600",
                    fontSize: "32px",
                    letterSpacing: "-0.035em",
                    lineHeight: "1.05",
                  }}
                >
                  {copy.Projects.AgricultureFarm}
                </h3>
                <p
                  style={{
                    margin: "0",
                    color: "#b4b4c2",
                    fontSize: "15px",
                    lineHeight: "1.6",
                    flex: "1",
                  }}
                >
                  {copy.Projects.AResponsiveWebsiteForAnAgricultura}
                </p>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.Projects.ResponsiveWebsite}
                </span>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    paddingTop: "16px",
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <a
                    className={"live-btn"}
                    href={links.farmDemo}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      height: "44px",
                      padding: "0 18px",
                      borderRadius: "999px",
                      background: "#2ee6f6",
                      color: "#041014",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    {copy.Projects.LiveDemo}
                    <span aria-hidden={"true"}>{copy.Projects.symbol3}</span>
                  </a>
                  <a
                    className={"u-link"}
                    href={links.farmCode}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{ fontSize: "14px" }}
                  >
                    {copy.Projects.Code}
                  </a>
                </div>
              </article>
              <article
                className={"arc-card reveal"}
                data-cursor-label={"View"}
                style={{
                  padding: "30px",
                  borderRadius: "26px",
                  background: "#0b0b10",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  minHeight: "290px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#2ee6f6",
                  }}
                >
                  {copy.Projects.item08WebApp}
                </span>
                <h3
                  className={"arc-name"}
                  style={{
                    margin: "0",
                    fontFamily: "var(--disp)",
                    fontWeight: "600",
                    fontSize: "32px",
                    letterSpacing: "-0.035em",
                    lineHeight: "1.05",
                  }}
                >
                  {copy.Projects.DisneyClone}
                </h3>
                <p
                  style={{
                    margin: "0",
                    color: "#b4b4c2",
                    fontSize: "15px",
                    lineHeight: "1.6",
                    flex: "1",
                  }}
                >
                  {copy.Projects.AResponsiveRecreationOfAStreamingB}
                </p>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.Projects.ResponsiveWebsite}
                </span>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    paddingTop: "16px",
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <a
                    className={"live-btn"}
                    href={links.disneyDemo}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      height: "44px",
                      padding: "0 18px",
                      borderRadius: "999px",
                      background: "#2ee6f6",
                      color: "#041014",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    {copy.Projects.LiveDemo}
                    <span aria-hidden={"true"}>{copy.Projects.symbol3}</span>
                  </a>
                  <a
                    className={"u-link"}
                    href={links.disneyCode}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{ fontSize: "14px" }}
                  >
                    {copy.Projects.Code}
                  </a>
                </div>
              </article>
              <article
                className={"arc-card reveal"}
                data-cursor-label={"View"}
                style={{
                  padding: "30px",
                  borderRadius: "26px",
                  background: "#0b0b10",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  minHeight: "290px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#2ee6f6",
                  }}
                >
                  {copy.Projects.item09WebApp}
                </span>
                <h3
                  className={"arc-name"}
                  style={{
                    margin: "0",
                    fontFamily: "var(--disp)",
                    fontWeight: "600",
                    fontSize: "32px",
                    letterSpacing: "-0.035em",
                    lineHeight: "1.05",
                  }}
                >
                  {copy.Projects.DestinClone}
                </h3>
                <p
                  style={{
                    margin: "0",
                    color: "#b4b4c2",
                    fontSize: "15px",
                    lineHeight: "1.6",
                    flex: "1",
                  }}
                >
                  {copy.Projects.ATravelWebsiteForExploringABeachDe}
                </p>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.Projects.ResponsiveWebsite}
                </span>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    paddingTop: "16px",
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <a
                    className={"live-btn"}
                    href={links.destinDemo}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      height: "44px",
                      padding: "0 18px",
                      borderRadius: "999px",
                      background: "#2ee6f6",
                      color: "#041014",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    {copy.Projects.LiveDemo}
                    <span aria-hidden={"true"}>{copy.Projects.symbol3}</span>
                  </a>
                  <a
                    className={"u-link"}
                    href={links.destinCode}
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                    style={{ fontSize: "14px" }}
                  >
                    {copy.Projects.Code}
                  </a>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export function Contact({ v }) {
  return (
    <>
      <section
        id={"contact"}
        style={{
          scrollMarginTop: "60px",
          position: "relative",
          padding: "clamp(96px, 11vw, 160px) var(--pad) 48px",
          background: "#08080b",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden={"true"}
          style={{
            position: "absolute",
            right: "-10%",
            top: "-20%",
            width: "70%",
            height: "90%",
            background:
              "radial-gradient( closest-side, rgba(46, 230, 246, 0.1), rgba(8, 8, 11, 0) )",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "relative",
            maxWidth: "1312px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "clamp(64px, 8vw, 112px)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "clamp(48px, 6vw, 96px)",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                flex: "1.3 1 460px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                gap: "40px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#8e8e9c",
                }}
              >
                {copy.Contact.item04Contact}
              </span>
              <h2
                className={"reveal-mask"}
                style={{
                  margin: "0",
                  fontFamily: "var(--disp)",
                  fontWeight: "700",
                  fontSize: "clamp(52px, 7.4vw, 112px)",
                  lineHeight: "0.92",
                  letterSpacing: "-0.05em",
                  textWrap: "balance",
                }}
              >
                {copy.Contact.LetSBuildSomethingThat}
                <span style={{ color: "#2ee6f6" }}>{copy.Contact.thinks}</span>
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0",
                  borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                <a
                  className={"u-link"}
                  href={copy.Contact.mailtoShivamswami8899GmailCom}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "16px",
                    padding: "22px 0",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                    backgroundSize: "0 0",
                    fontFamily: "var(--disp)",
                    fontSize: "clamp(20px, 2.2vw, 30px)",
                    fontWeight: "500",
                    letterSpacing: "-0.025em",
                    color: "#ececf1",
                    wordBreak: "break-all",
                  }}
                >
                  {copy.Contact.shivamswami8899GmailCom}
                  <span aria-hidden={"true"} style={{ color: "#2ee6f6" }}>
                    {copy.Contact.symbol}
                  </span>
                </a>
                <a
                  className={"u-link"}
                  href={copy.Contact.tel918890440709}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "16px",
                    padding: "22px 0",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                    backgroundSize: "0 0",
                    fontFamily: "var(--disp)",
                    fontSize: "clamp(20px, 2.2vw, 30px)",
                    fontWeight: "500",
                    letterSpacing: "-0.025em",
                    color: "#ececf1",
                  }}
                >
                  {copy.Contact.item918890440709}
                  <span aria-hidden={"true"} style={{ color: "#2ee6f6" }}>
                    {copy.Contact.symbol}
                  </span>
                </a>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "28px",
                  flexWrap: "wrap",
                  alignItems: "center",
                  fontSize: "15px",
                }}
              >
                <button
                  type={"button"}
                  className={"dock-btn"}
                  onClick={v.copyEmail}
                  data-cursor-label={"Copy"}
                  style={{ border: "1px solid rgba(255, 255, 255, 0.18)" }}
                >
                  {copy.Contact.CopyEmail}
                </button>
                <a
                  className={"u-link"}
                  href={links.github}
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {copy.Contact.GitHub}
                </a>
                <a
                  className={"u-link"}
                  href={links.linkedin}
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {copy.Contact.LinkedIn}
                </a>
                <a
                  className={"u-link"}
                  href={links.instagram}
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {copy.Contact.Instagram}
                </a>
                <a
                  className={"u-link"}
                  href={links.twitter}
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {copy.Contact.XTwitter}
                </a>
              </div>
            </div>
            <form
              style={{
                flex: "1 1 400px",
                minWidth: "0",
                padding: "clamp(24px, 3vw, 40px)",
                borderRadius: "28px",
                background: "rgba(255, 255, 255, 0.025)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--disp)",
                  fontSize: "24px",
                  fontWeight: "500",
                  letterSpacing: "-0.02em",
                }}
              >
                {copy.Contact.TellMeAboutYourProject}
              </span>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat( auto-fit, minmax(min(180px, 100%), 1fr) )",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <label
                    htmlFor={"cf-name"}
                    style={{ fontSize: "13px", color: "#b4b4c2" }}
                  >
                    {copy.Contact.Name}
                  </label>
                  <input
                    className={"field"}
                    id={"cf-name"}
                    type={"text"}
                    autoComplete={"name"}
                    style={{
                      height: "52px",
                      padding: "0 16px",
                      borderRadius: "14px",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      background: "#060608",
                      color: "#ececf1",
                      font: '400 15px "Inter", system-ui, sans-serif',
                    }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <label
                    htmlFor={"cf-email"}
                    style={{ fontSize: "13px", color: "#b4b4c2" }}
                  >
                    {copy.Contact.Email}
                  </label>
                  <input
                    className={"field"}
                    id={"cf-email"}
                    type={"email"}
                    autoComplete={"email"}
                    style={{
                      height: "52px",
                      padding: "0 16px",
                      borderRadius: "14px",
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      background: "#060608",
                      color: "#ececf1",
                      font: '400 15px "Inter", system-ui, sans-serif',
                    }}
                  />
                </div>
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <label
                  htmlFor={"cf-type"}
                  style={{ fontSize: "13px", color: "#b4b4c2" }}
                >
                  {copy.Contact.WhatDoYouNeed}
                </label>
                <select
                  className={"field"}
                  id={"cf-type"}
                  style={{
                    height: "52px",
                    padding: "0 16px",
                    borderRadius: "14px",
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    background: "#060608",
                    color: "#ececf1",
                    font: '400 15px "Inter", system-ui, sans-serif',
                  }}
                >
                  <option>{copy.Contact.GenerativeAIChatExperience}</option>
                  <option>{copy.Contact.FullStackProduct}</option>
                  <option>{copy.Contact.FrontEnd3DWebsite}</option>
                  <option>{copy.Contact.SomethingElse}</option>
                </select>
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <label
                  htmlFor={"cf-msg"}
                  style={{ fontSize: "13px", color: "#b4b4c2" }}
                >
                  {copy.Contact.Message}
                </label>
                <textarea
                  className={"field"}
                  id={"cf-msg"}
                  rows={5}
                  style={{
                    padding: "14px 16px",
                    borderRadius: "14px",
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    background: "#060608",
                    color: "#ececf1",
                    font: '400 15px/1.5 "Inter", system-ui, sans-serif',
                    resize: "vertical",
                  }}
                />
              </div>
              <button
                className={"btn-primary"}
                type={"button"}
                onClick={v.sendMessage}
                data-cursor-label={"Send"}
                style={{
                  height: "56px",
                  borderRadius: "999px",
                  border: "0",
                  background: "#2ee6f6",
                  color: "#041014",
                  font: '600 15px "Inter", system-ui, sans-serif',
                  cursor: "pointer",
                }}
              >
                {copy.Contact.SendMessage}
              </button>
              <span style={{ fontSize: "13px", color: "#8e8e9c" }}>
                {copy.Contact.OpensAReadyToSendDraftInYourEmailA}
              </span>
            </form>
          </div>
          <footer
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "20px",
              flexWrap: "wrap",
              paddingTop: "28px",
              borderTop: "1px solid rgba(255, 255, 255, 0.1)",
              fontFamily: "var(--mono)",
              fontSize: "12px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#8e8e9c",
            }}
          >
            <span>{copy.Contact.item2026ShivamSwami}</span>
            <span>{copy.Contact.DesignedBuiltInIndia}</span>
            <a
              className={"btn-ghost"}
              href={copy.Contact.Top}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                height: "44px",
                padding: "0 18px",
                borderRadius: "999px",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                color: "#ececf1",
              }}
            >
              {copy.Contact.BackToTop}
              <span aria-hidden={"true"}>{copy.Contact.symbol2}</span>
            </a>
          </footer>
        </div>
      </section>
    </>
  );
}
export function CaseStudy({ v }) {
  return (
    <>
      {v.csOpen && (
        <>
          <div
            data-case={""}
            data-lenis-prevent={""}
            role={"dialog"}
            aria-modal={"true"}
            aria-label={copy.CaseStudy.ProjectCaseStudy}
            tabIndex={-1}
            onKeyDown={v.caseKey}
            onWheel={v.stopWheel}
            style={{
              left: "0",
              right: "0",
              overscrollBehavior: "contain",
              zIndex: "120",
              background: "#060608",
              color: "#ececf1",
              overflowY: "auto",
              outline: "none",
              position: v.ov.pos,
              top: v.ov.top,
              bottom: v.ov.bottom,
              height: v.ov.h,
            }}
          >
            <div
              style={{
                position: "sticky",
                top: "0",
                zIndex: "2",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                background: "rgba(6, 6, 8, 0.7)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
              }}
            >
              <div
                style={{
                  maxWidth: "1312px",
                  margin: "0 auto",
                  minHeight: "72px",
                  padding: "12px var(--pad)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                }}
              >
                <button
                  type={"button"}
                  className={"dock-btn"}
                  onClick={v.closeCase}
                  data-cursor-label={"Back"}
                  style={{ border: "1px solid rgba(255, 255, 255, 0.16)" }}
                >
                  {copy.CaseStudy.BackToPortfolio}
                </button>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.CaseStudy.CaseStudyEscToClose}
                </span>
              </div>
            </div>
            {v.csPhysio && (
              <>
                <article
                  style={{
                    maxWidth: "1312px",
                    margin: "0 auto",
                    padding: "64px var(--pad) 120px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "88px",
                  }}
                >
                  <header
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "28px",
                    }}
                  >
                    <span
                      className={"cs-rise"}
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: "12px",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#2ee6f6",
                      }}
                    >
                      {copy.CaseStudy.item01HealthcareProduct}
                    </span>
                    <h2
                      className={"cs-rise cs-d1"}
                      style={{
                        margin: "0",
                        fontFamily: "var(--disp)",
                        fontWeight: "700",
                        fontSize: "clamp(64px, 11vw, 168px)",
                        lineHeight: "0.88",
                        letterSpacing: "-0.055em",
                      }}
                    >
                      {copy.CaseStudy.PhysioFlow}
                      <span style={{ color: "#2ee6f6" }}>
                        {copy.CaseStudy.symbol}
                      </span>
                    </h2>
                    <p
                      className={"cs-rise cs-d2"}
                      style={{
                        margin: "0",
                        maxWidth: "760px",
                        fontSize: "clamp(19px, 1.8vw, 24px)",
                        lineHeight: "1.5",
                        color: "#b4b4c2",
                      }}
                    >
                      {copy.CaseStudy.APhysiotherapyWorkspaceWithA3DAnat}
                    </p>
                    <dl
                      className={"cs-rise cs-d3"}
                      style={{
                        margin: "0",
                        display: "grid",
                        gridTemplateColumns:
                          "repeat( auto-fit, minmax(min(200px, 100%), 1fr) )",
                        gap: "1px",
                        background: "rgba(255, 255, 255, 0.08)",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        borderRadius: "20px",
                        overflow: "hidden",
                      }}
                    >
                      <div style={{ background: "#060608", padding: "22px" }}>
                        <dt
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {copy.CaseStudy.Role}
                        </dt>
                        <dd style={{ margin: "8px 0 0", fontSize: "17px" }}>
                          {copy.CaseStudy.YOURROLE}
                        </dd>
                      </div>
                      <div style={{ background: "#060608", padding: "22px" }}>
                        <dt
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {copy.CaseStudy.Year}
                        </dt>
                        <dd style={{ margin: "8px 0 0", fontSize: "17px" }}>
                          {copy.CaseStudy.YEAR}
                        </dd>
                      </div>
                      <div style={{ background: "#060608", padding: "22px" }}>
                        <dt
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {copy.CaseStudy.Stack}
                        </dt>
                        <dd style={{ margin: "8px 0 0", fontSize: "17px" }}>
                          {copy.CaseStudy.NextJsSupabaseThreeJs}
                        </dd>
                      </div>
                      <div
                        style={{
                          background: "#060608",
                          padding: "22px",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <dt
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {copy.CaseStudy.Links}
                        </dt>
                        <dd
                          style={{
                            margin: "0",
                            display: "flex",
                            gap: "16px",
                            flexWrap: "wrap",
                          }}
                        >
                          <a
                            className={"u-link"}
                            href={links.physioDemo}
                            target={"_blank"}
                            rel={"noopener noreferrer"}
                            style={{ color: "#2ee6f6" }}
                          >
                            {copy.CaseStudy.LiveDemo}
                          </a>
                          <a
                            className={"u-link"}
                            href={links.physioSource}
                            target={"_blank"}
                            rel={"noopener noreferrer"}
                          >
                            {copy.CaseStudy.Source}
                          </a>
                        </dd>
                      </div>
                    </dl>
                  </header>
                  <div
                    data-picture-slot={""}
                    style={{
                      width: "100%",
                      aspectRatio: "16 / 9",
                      borderRadius: "28px",
                      background: "#0e0f14",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      display: "grid",
                      placeItems: "center",
                      color: "#8e8e9c",
                      fontSize: "14px",
                      position: "relative",
                    }}
                  >
                    {/* TODO: supply physioHero in data.js */}
                    <Picture slot={pictures.physioHero} />
                  </div>
                  <section
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "40px 80px",
                    }}
                  >
                    <h3
                      style={{
                        flex: "1 1 240px",
                        margin: "0",
                        fontFamily: "var(--disp)",
                        fontWeight: "600",
                        fontSize: "40px",
                        letterSpacing: "-0.04em",
                        lineHeight: "1",
                      }}
                    >
                      {copy.CaseStudy.WhatItDoes}
                    </h3>
                    <div
                      style={{
                        flex: "2.5 1 560px",
                        display: "grid",
                        gridTemplateColumns:
                          "repeat( auto-fit, minmax(min(240px, 100%), 1fr) )",
                        gap: "14px",
                      }}
                    >
                      <div
                        style={{
                          padding: "26px",
                          borderRadius: "20px",
                          background: "#0b0b10",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#2ee6f6",
                          }}
                        >
                          {copy.CaseStudy.item01}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--disp)",
                            fontSize: "22px",
                            fontWeight: "600",
                          }}
                        >
                          {copy.CaseStudy.item3DAnatomyExplorer}
                        </span>
                        <span
                          style={{
                            fontSize: "15px",
                            color: "#b4b4c2",
                            lineHeight: "1.55",
                          }}
                        >
                          {copy.CaseStudy.AnInteractiveThreeJsViewOfTheBodyF}
                        </span>
                      </div>
                      <div
                        style={{
                          padding: "26px",
                          borderRadius: "20px",
                          background: "#0b0b10",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#2ee6f6",
                          }}
                        >
                          {copy.CaseStudy.item02}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--disp)",
                            fontSize: "22px",
                            fontWeight: "600",
                          }}
                        >
                          {copy.CaseStudy.ExercisePrescriptions}
                        </span>
                        <span
                          style={{
                            fontSize: "15px",
                            color: "#b4b4c2",
                            lineHeight: "1.55",
                          }}
                        >
                          {copy.CaseStudy.TherapistsAssignExercisesPatientsF}
                        </span>
                      </div>
                      <div
                        style={{
                          padding: "26px",
                          borderRadius: "20px",
                          background: "#0b0b10",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#2ee6f6",
                          }}
                        >
                          {copy.CaseStudy.item03}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--disp)",
                            fontSize: "22px",
                            fontWeight: "600",
                          }}
                        >
                          {copy.CaseStudy.Appointments}
                        </span>
                        <span
                          style={{
                            fontSize: "15px",
                            color: "#b4b4c2",
                            lineHeight: "1.55",
                          }}
                        >
                          {copy.CaseStudy.SchedulingForPatientAndTherapistSe}
                        </span>
                      </div>
                      <div
                        style={{
                          padding: "26px",
                          borderRadius: "20px",
                          background: "#0b0b10",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#2ee6f6",
                          }}
                        >
                          {copy.CaseStudy.item04}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--disp)",
                            fontSize: "22px",
                            fontWeight: "600",
                          }}
                        >
                          {copy.CaseStudy.RecoveryReports}
                        </span>
                        <span
                          style={{
                            fontSize: "15px",
                            color: "#b4b4c2",
                            lineHeight: "1.55",
                          }}
                        >
                          {copy.CaseStudy.PatientRecoveryReportingAlongsideT}
                        </span>
                      </div>
                    </div>
                  </section>
                  <section
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "28px",
                    }}
                  >
                    <h3
                      style={{
                        margin: "0",
                        fontFamily: "var(--disp)",
                        fontWeight: "600",
                        fontSize: "40px",
                        letterSpacing: "-0.04em",
                        lineHeight: "1",
                      }}
                    >
                      {copy.CaseStudy.HowItFitsTogether}
                    </h3>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "stretch",
                        gap: "0",
                        borderRadius: "24px",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        background: "#0a0a0d",
                        padding: "28px",
                        position: "relative",
                      }}
                    >
                      <div
                        style={{
                          flex: "1 1 200px",
                          padding: "18px",
                          borderRadius: "16px",
                          border: "1px solid rgba(46, 230, 246, 0.4)",
                          background: "rgba(46, 230, 246, 0.05)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "6px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#2ee6f6",
                          }}
                        >
                          {copy.CaseStudy.NextJs}
                        </span>
                        <span style={{ fontWeight: "600" }}>
                          {copy.CaseStudy.PatientTherapistDashboards}
                        </span>
                      </div>
                      <div
                        aria-hidden={"true"}
                        style={{
                          flex: "0 1 60px",
                          minWidth: "32px",
                          position: "relative",
                          alignSelf: "center",
                          height: "2px",
                          background: "rgba(255, 255, 255, 0.12)",
                        }}
                      >
                        <span
                          className={"flow-dot"}
                          style={{
                            position: "absolute",
                            top: "-3px",
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "#2ee6f6",
                          }}
                        />
                      </div>
                      <div
                        style={{
                          flex: "1 1 200px",
                          padding: "18px",
                          borderRadius: "16px",
                          border: "1px solid rgba(255, 255, 255, 0.14)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "6px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                          }}
                        >
                          {copy.CaseStudy.ThreeJs}
                        </span>
                        <span style={{ fontWeight: "600" }}>
                          {copy.CaseStudy.item3DAnatomyExplorer}
                        </span>
                      </div>
                      <div
                        aria-hidden={"true"}
                        style={{
                          flex: "0 1 60px",
                          minWidth: "32px",
                          position: "relative",
                          alignSelf: "center",
                          height: "2px",
                          background: "rgba(255, 255, 255, 0.12)",
                        }}
                      >
                        <span
                          className={"flow-dot"}
                          style={{
                            position: "absolute",
                            top: "-3px",
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "#2ee6f6",
                            animationDelay: "0.8s",
                          }}
                        />
                      </div>
                      <div
                        style={{
                          flex: "1 1 200px",
                          padding: "18px",
                          borderRadius: "16px",
                          border: "1px solid rgba(255, 255, 255, 0.14)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "6px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                          }}
                        >
                          {copy.CaseStudy.Supabase}
                        </span>
                        <span style={{ fontWeight: "600" }}>
                          {copy.CaseStudy.ApplicationData}
                        </span>
                      </div>
                      <div
                        aria-hidden={"true"}
                        style={{
                          flex: "0 1 60px",
                          minWidth: "32px",
                          position: "relative",
                          alignSelf: "center",
                          height: "2px",
                          background: "rgba(255, 255, 255, 0.12)",
                        }}
                      >
                        <span
                          className={"flow-dot"}
                          style={{
                            position: "absolute",
                            top: "-3px",
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "#2ee6f6",
                            animationDelay: "1.6s",
                          }}
                        />
                      </div>
                      <div
                        style={{
                          flex: "1 1 200px",
                          padding: "18px",
                          borderRadius: "16px",
                          border: "1px solid rgba(255, 255, 255, 0.14)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "6px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                          }}
                        >
                          {copy.CaseStudy.Reports}
                        </span>
                        <span style={{ fontWeight: "600" }}>
                          {copy.CaseStudy.RecoveryReports}
                        </span>
                      </div>
                    </div>
                    <span style={{ fontSize: "14px", color: "#8e8e9c" }}>
                      {copy.CaseStudy.ASimplifiedViewOfHowTheStackFitsTo}
                    </span>
                  </section>
                  <section
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat( auto-fit, minmax(min(420px, 100%), 1fr) )",
                      gap: "16px",
                    }}
                  >
                    <div
                      data-picture-slot={""}
                      style={{
                        width: "100%",
                        aspectRatio: "4 / 3",
                        borderRadius: "24px",
                        background: "#0e0f14",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        display: "grid",
                        placeItems: "center",
                        color: "#8e8e9c",
                        fontSize: "14px",
                        position: "relative",
                      }}
                    >
                      {/* TODO: supply anatomy in data.js */}
                      <Picture slot={pictures.anatomy} />
                    </div>
                    <div
                      data-picture-slot={""}
                      style={{
                        width: "100%",
                        aspectRatio: "4 / 3",
                        borderRadius: "24px",
                        background: "#0e0f14",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        display: "grid",
                        placeItems: "center",
                        color: "#8e8e9c",
                        fontSize: "14px",
                        position: "relative",
                      }}
                    >
                      {/* TODO: supply dashboard in data.js */}
                      <Picture slot={pictures.dashboard} />
                    </div>
                  </section>
                  <section
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "40px 80px",
                    }}
                  >
                    <h3
                      style={{
                        flex: "1 1 240px",
                        margin: "0",
                        fontFamily: "var(--disp)",
                        fontWeight: "600",
                        fontSize: "40px",
                        letterSpacing: "-0.04em",
                        lineHeight: "1",
                      }}
                    >
                      {copy.CaseStudy.ChallengesLearnings}
                    </h3>
                    <p
                      style={{
                        flex: "2.5 1 560px",
                        margin: "0",
                        fontSize: "18px",
                        lineHeight: "1.7",
                        color: "#b4b4c2",
                      }}
                    >
                      {copy.CaseStudy.ADDYOURNOTESWhatWasHardestToBuildT}
                    </p>
                  </section>
                  <button
                    type={"button"}
                    onClick={v.openAthlete}
                    data-cursor-label={"Next"}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                      gap: "24px",
                      padding: "40px 0 0",
                      border: "0",
                      borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                      background: "transparent",
                      color: "#ececf1",
                      cursor: "pointer",
                      textAlign: "left",
                      font: "inherit",
                    }}
                  >
                    <span
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--mono)",
                          fontSize: "12px",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: "#8e8e9c",
                        }}
                      >
                        {copy.CaseStudy.NextCaseStudy}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--disp)",
                          fontWeight: "600",
                          fontSize: "clamp(40px, 6vw, 88px)",
                          letterSpacing: "-0.045em",
                          lineHeight: "0.95",
                        }}
                      >
                        {copy.CaseStudy.CalisthenicsAthleteOS}
                      </span>
                    </span>
                    <span
                      aria-hidden={"true"}
                      style={{ fontSize: "48px", color: "#2ee6f6" }}
                    >
                      {copy.CaseStudy.symbol2}
                    </span>
                  </button>
                </article>
              </>
            )}
            {v.csAthlete && (
              <>
                <article
                  style={{
                    maxWidth: "1312px",
                    margin: "0 auto",
                    padding: "64px var(--pad) 120px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "88px",
                  }}
                >
                  <header
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "28px",
                    }}
                  >
                    <span
                      className={"cs-rise"}
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: "12px",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#2ee6f6",
                      }}
                    >
                      {copy.CaseStudy.item02MovementInteractive}
                    </span>
                    <h2
                      className={"cs-rise cs-d1"}
                      style={{
                        margin: "0",
                        fontFamily: "var(--disp)",
                        fontWeight: "700",
                        fontSize: "clamp(56px, 9vw, 140px)",
                        lineHeight: "0.9",
                        letterSpacing: "-0.055em",
                      }}
                    >
                      {copy.CaseStudy.CalisthenicsAthleteOS}
                      <span style={{ color: "#2ee6f6" }}>
                        {copy.CaseStudy.symbol}
                      </span>
                    </h2>
                    <p
                      className={"cs-rise cs-d2"}
                      style={{
                        margin: "0",
                        maxWidth: "760px",
                        fontSize: "clamp(19px, 1.8vw, 24px)",
                        lineHeight: "1.5",
                        color: "#b4b4c2",
                      }}
                    >
                      {copy.CaseStudy.GuidedWorkoutsSkillProgressionAndA}
                    </p>
                    <dl
                      className={"cs-rise cs-d3"}
                      style={{
                        margin: "0",
                        display: "grid",
                        gridTemplateColumns:
                          "repeat( auto-fit, minmax(min(200px, 100%), 1fr) )",
                        gap: "1px",
                        background: "rgba(255, 255, 255, 0.08)",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        borderRadius: "20px",
                        overflow: "hidden",
                      }}
                    >
                      <div style={{ background: "#060608", padding: "22px" }}>
                        <dt
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {copy.CaseStudy.Role}
                        </dt>
                        <dd style={{ margin: "8px 0 0", fontSize: "17px" }}>
                          {copy.CaseStudy.YOURROLE}
                        </dd>
                      </div>
                      <div style={{ background: "#060608", padding: "22px" }}>
                        <dt
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {copy.CaseStudy.Year}
                        </dt>
                        <dd style={{ margin: "8px 0 0", fontSize: "17px" }}>
                          {copy.CaseStudy.YEAR}
                        </dd>
                      </div>
                      <div style={{ background: "#060608", padding: "22px" }}>
                        <dt
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {copy.CaseStudy.Stack}
                        </dt>
                        <dd style={{ margin: "8px 0 0", fontSize: "17px" }}>
                          {copy.CaseStudy.NextJsMediaPipePostgreSQL}
                        </dd>
                      </div>
                      <div
                        style={{
                          background: "#060608",
                          padding: "22px",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <dt
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {copy.CaseStudy.Links}
                        </dt>
                        <dd
                          style={{
                            margin: "0",
                            display: "flex",
                            gap: "16px",
                            flexWrap: "wrap",
                          }}
                        >
                          <a
                            className={"u-link"}
                            href={links.athleteDemo}
                            target={"_blank"}
                            rel={"noopener noreferrer"}
                            style={{ color: "#2ee6f6" }}
                          >
                            {copy.CaseStudy.LiveDemo}
                          </a>
                          <a
                            className={"u-link"}
                            href={links.athleteSource}
                            target={"_blank"}
                            rel={"noopener noreferrer"}
                          >
                            {copy.CaseStudy.Source}
                          </a>
                        </dd>
                      </div>
                    </dl>
                  </header>
                  <div
                    data-picture-slot={""}
                    style={{
                      width: "100%",
                      aspectRatio: "16 / 9",
                      borderRadius: "28px",
                      background: "#0e0f14",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      display: "grid",
                      placeItems: "center",
                      color: "#8e8e9c",
                      fontSize: "14px",
                      position: "relative",
                    }}
                  >
                    {/* TODO: supply athleteHero in data.js */}
                    <Picture slot={pictures.athleteHero} />
                  </div>
                  <section
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "40px 80px",
                    }}
                  >
                    <h3
                      style={{
                        flex: "1 1 240px",
                        margin: "0",
                        fontFamily: "var(--disp)",
                        fontWeight: "600",
                        fontSize: "40px",
                        letterSpacing: "-0.04em",
                        lineHeight: "1",
                      }}
                    >
                      {copy.CaseStudy.WhatItDoes}
                    </h3>
                    <div
                      style={{
                        flex: "2.5 1 560px",
                        display: "grid",
                        gridTemplateColumns:
                          "repeat( auto-fit, minmax(min(240px, 100%), 1fr) )",
                        gap: "14px",
                      }}
                    >
                      <div
                        style={{
                          padding: "26px",
                          borderRadius: "20px",
                          background: "#0b0b10",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#2ee6f6",
                          }}
                        >
                          {copy.CaseStudy.item01}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--disp)",
                            fontSize: "22px",
                            fontWeight: "600",
                          }}
                        >
                          {copy.CaseStudy.GuidedWorkouts}
                        </span>
                        <span
                          style={{
                            fontSize: "15px",
                            color: "#b4b4c2",
                            lineHeight: "1.55",
                          }}
                        >
                          {copy.CaseStudy.StructuredSessionsToFollowStepBySt}
                        </span>
                      </div>
                      <div
                        style={{
                          padding: "26px",
                          borderRadius: "20px",
                          background: "#0b0b10",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#2ee6f6",
                          }}
                        >
                          {copy.CaseStudy.item02}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--disp)",
                            fontSize: "22px",
                            fontWeight: "600",
                          }}
                        >
                          {copy.CaseStudy.SkillProgression}
                        </span>
                        <span
                          style={{
                            fontSize: "15px",
                            color: "#b4b4c2",
                            lineHeight: "1.55",
                          }}
                        >
                          {copy.CaseStudy.CalisthenicsSkillsBrokenIntoProgre}
                        </span>
                      </div>
                      <div
                        style={{
                          padding: "26px",
                          borderRadius: "20px",
                          background: "#0b0b10",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#2ee6f6",
                          }}
                        >
                          {copy.CaseStudy.item03}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--disp)",
                            fontSize: "22px",
                            fontWeight: "600",
                          }}
                        >
                          {copy.CaseStudy.OnDeviceFormCoach}
                        </span>
                        <span
                          style={{
                            fontSize: "15px",
                            color: "#b4b4c2",
                            lineHeight: "1.55",
                          }}
                        >
                          {copy.CaseStudy.MediaPipePoseTrackingOnLiveCameraS}
                        </span>
                      </div>
                      <div
                        style={{
                          padding: "26px",
                          borderRadius: "20px",
                          background: "#0b0b10",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#2ee6f6",
                          }}
                        >
                          {copy.CaseStudy.item04}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--disp)",
                            fontSize: "22px",
                            fontWeight: "600",
                          }}
                        >
                          {copy.CaseStudy.PlannerHistory}
                        </span>
                        <span
                          style={{
                            fontSize: "15px",
                            color: "#b4b4c2",
                            lineHeight: "1.55",
                          }}
                        >
                          {copy.CaseStudy.ATrainingPlannerConnectedToWorkout}
                        </span>
                      </div>
                    </div>
                  </section>
                  <section
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "28px",
                    }}
                  >
                    <h3
                      style={{
                        margin: "0",
                        fontFamily: "var(--disp)",
                        fontWeight: "600",
                        fontSize: "40px",
                        letterSpacing: "-0.04em",
                        lineHeight: "1",
                      }}
                    >
                      {copy.CaseStudy.HowItFitsTogether}
                    </h3>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "stretch",
                        gap: "0",
                        borderRadius: "24px",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        background: "#0a0a0d",
                        padding: "28px",
                      }}
                    >
                      <div
                        style={{
                          flex: "1 1 180px",
                          padding: "18px",
                          borderRadius: "16px",
                          border: "1px solid rgba(46, 230, 246, 0.4)",
                          background: "rgba(46, 230, 246, 0.05)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "6px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#2ee6f6",
                          }}
                        >
                          {copy.CaseStudy.Input}
                        </span>
                        <span style={{ fontWeight: "600" }}>
                          {copy.CaseStudy.LiveCameraOrRecordedClip}
                        </span>
                      </div>
                      <div
                        aria-hidden={"true"}
                        style={{
                          flex: "0 1 50px",
                          minWidth: "28px",
                          position: "relative",
                          alignSelf: "center",
                          height: "2px",
                          background: "rgba(255, 255, 255, 0.12)",
                        }}
                      >
                        <span
                          className={"flow-dot"}
                          style={{
                            position: "absolute",
                            top: "-3px",
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "#2ee6f6",
                          }}
                        />
                      </div>
                      <div
                        style={{
                          flex: "1 1 180px",
                          padding: "18px",
                          borderRadius: "16px",
                          border: "1px solid rgba(255, 255, 255, 0.14)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "6px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                          }}
                        >
                          {copy.CaseStudy.MediaPipeOnDevice}
                        </span>
                        <span style={{ fontWeight: "600" }}>
                          {copy.CaseStudy.PoseTracking}
                        </span>
                      </div>
                      <div
                        aria-hidden={"true"}
                        style={{
                          flex: "0 1 50px",
                          minWidth: "28px",
                          position: "relative",
                          alignSelf: "center",
                          height: "2px",
                          background: "rgba(255, 255, 255, 0.12)",
                        }}
                      >
                        <span
                          className={"flow-dot"}
                          style={{
                            position: "absolute",
                            top: "-3px",
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "#2ee6f6",
                            animationDelay: "0.8s",
                          }}
                        />
                      </div>
                      <div
                        style={{
                          flex: "1 1 180px",
                          padding: "18px",
                          borderRadius: "16px",
                          border: "1px solid rgba(255, 255, 255, 0.14)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "6px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                          }}
                        >
                          {copy.CaseStudy.Coach}
                        </span>
                        <span style={{ fontWeight: "600" }}>
                          {copy.CaseStudy.FormFeedback}
                        </span>
                      </div>
                      <div
                        aria-hidden={"true"}
                        style={{
                          flex: "0 1 50px",
                          minWidth: "28px",
                          position: "relative",
                          alignSelf: "center",
                          height: "2px",
                          background: "rgba(255, 255, 255, 0.12)",
                        }}
                      >
                        <span
                          className={"flow-dot"}
                          style={{
                            position: "absolute",
                            top: "-3px",
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "#2ee6f6",
                            animationDelay: "1.6s",
                          }}
                        />
                      </div>
                      <div
                        style={{
                          flex: "1 1 180px",
                          padding: "18px",
                          borderRadius: "16px",
                          border: "1px solid rgba(255, 255, 255, 0.14)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "6px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                          }}
                        >
                          {copy.CaseStudy.PostgreSQL}
                        </span>
                        <span style={{ fontWeight: "600" }}>
                          {copy.CaseStudy.WorkoutHistoryPlanner}
                        </span>
                      </div>
                    </div>
                    <span style={{ fontSize: "14px", color: "#8e8e9c" }}>
                      {copy.CaseStudy.ASimplifiedViewOfHowTheStackFitsTo}
                    </span>
                  </section>
                  <section
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat( auto-fit, minmax(min(420px, 100%), 1fr) )",
                      gap: "16px",
                    }}
                  >
                    <div
                      data-picture-slot={""}
                      style={{
                        width: "100%",
                        aspectRatio: "4 / 3",
                        borderRadius: "24px",
                        background: "#0e0f14",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        display: "grid",
                        placeItems: "center",
                        color: "#8e8e9c",
                        fontSize: "14px",
                        position: "relative",
                      }}
                    >
                      {/* TODO: supply formCoach in data.js */}
                      <Picture slot={pictures.formCoach} />
                    </div>
                    <div
                      data-picture-slot={""}
                      style={{
                        width: "100%",
                        aspectRatio: "4 / 3",
                        borderRadius: "24px",
                        background: "#0e0f14",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        display: "grid",
                        placeItems: "center",
                        color: "#8e8e9c",
                        fontSize: "14px",
                        position: "relative",
                      }}
                    >
                      {/* TODO: supply planner in data.js */}
                      <Picture slot={pictures.planner} />
                    </div>
                  </section>
                  <section
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "40px 80px",
                    }}
                  >
                    <h3
                      style={{
                        flex: "1 1 240px",
                        margin: "0",
                        fontFamily: "var(--disp)",
                        fontWeight: "600",
                        fontSize: "40px",
                        letterSpacing: "-0.04em",
                        lineHeight: "1",
                      }}
                    >
                      {copy.CaseStudy.ChallengesLearnings}
                    </h3>
                    <p
                      style={{
                        flex: "2.5 1 560px",
                        margin: "0",
                        fontSize: "18px",
                        lineHeight: "1.7",
                        color: "#b4b4c2",
                      }}
                    >
                      {copy.CaseStudy.ADDYOURNOTESWhatWasHardestToBuildT}
                    </p>
                  </section>
                  <button
                    type={"button"}
                    onClick={v.openFluid}
                    data-cursor-label={"Next"}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                      gap: "24px",
                      padding: "40px 0 0",
                      border: "0",
                      borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                      background: "transparent",
                      color: "#ececf1",
                      cursor: "pointer",
                      textAlign: "left",
                      font: "inherit",
                    }}
                  >
                    <span
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--mono)",
                          fontSize: "12px",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: "#8e8e9c",
                        }}
                      >
                        {copy.CaseStudy.NextCaseStudy}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--disp)",
                          fontWeight: "600",
                          fontSize: "clamp(40px, 6vw, 88px)",
                          letterSpacing: "-0.045em",
                          lineHeight: "0.95",
                        }}
                      >
                        {copy.CaseStudy.FluidGPTIntegrations}
                      </span>
                    </span>
                    <span
                      aria-hidden={"true"}
                      style={{ fontSize: "48px", color: "#2ee6f6" }}
                    >
                      {copy.CaseStudy.symbol2}
                    </span>
                  </button>
                </article>
              </>
            )}
            {v.csFluid && (
              <>
                <article
                  style={{
                    maxWidth: "1312px",
                    margin: "0 auto",
                    padding: "64px var(--pad) 120px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "88px",
                  }}
                >
                  <header
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "28px",
                    }}
                  >
                    <span
                      className={"cs-rise"}
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: "12px",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#2ee6f6",
                      }}
                    >
                      {copy.CaseStudy.item03GenerativeAIFluidAI}
                    </span>
                    <h2
                      className={"cs-rise cs-d1"}
                      style={{
                        margin: "0",
                        fontFamily: "var(--disp)",
                        fontWeight: "700",
                        fontSize: "clamp(56px, 9vw, 140px)",
                        lineHeight: "0.9",
                        letterSpacing: "-0.055em",
                      }}
                    >
                      {copy.CaseStudy.FluidGPTIntegrations}
                      <span style={{ color: "#2ee6f6" }}>
                        {copy.CaseStudy.symbol}
                      </span>
                    </h2>
                    <p
                      className={"cs-rise cs-d2"}
                      style={{
                        margin: "0",
                        maxWidth: "760px",
                        fontSize: "clamp(19px, 1.8vw, 24px)",
                        lineHeight: "1.5",
                        color: "#b4b4c2",
                      }}
                    >
                      {copy.CaseStudy.MyWorkAtFluidAIConnectsAgentsToEnt}
                    </p>
                    <dl
                      className={"cs-rise cs-d3"}
                      style={{
                        margin: "0",
                        display: "grid",
                        gridTemplateColumns:
                          "repeat( auto-fit, minmax(min(200px, 100%), 1fr) )",
                        gap: "1px",
                        background: "rgba(255, 255, 255, 0.08)",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        borderRadius: "20px",
                        overflow: "hidden",
                      }}
                    >
                      <div style={{ background: "#060608", padding: "22px" }}>
                        <dt
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {copy.CaseStudy.Role}
                        </dt>
                        <dd style={{ margin: "8px 0 0", fontSize: "17px" }}>
                          {copy.CaseStudy.FullStackGenAIDeveloper}
                        </dd>
                      </div>
                      <div style={{ background: "#060608", padding: "22px" }}>
                        <dt
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {copy.CaseStudy.Company}
                        </dt>
                        <dd style={{ margin: "8px 0 0", fontSize: "17px" }}>
                          {copy.CaseStudy.FluidAI}
                        </dd>
                      </div>
                      <div style={{ background: "#060608", padding: "22px" }}>
                        <dt
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {copy.CaseStudy.Stack}
                        </dt>
                        <dd style={{ margin: "8px 0 0", fontSize: "17px" }}>
                          {copy.CaseStudy.MCPJavaScriptSSEMermaid}
                        </dd>
                      </div>
                      <div
                        style={{
                          background: "#060608",
                          padding: "22px",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <dt
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {copy.CaseStudy.Links}
                        </dt>
                        <dd
                          style={{
                            margin: "0",
                            display: "flex",
                            gap: "16px",
                            flexWrap: "wrap",
                          }}
                        >
                          <a
                            className={"u-link"}
                            href={links.fluidDemo}
                            target={"_blank"}
                            rel={"noopener noreferrer"}
                            style={{ color: "#2ee6f6" }}
                          >
                            {copy.CaseStudy.LiveDemo}
                          </a>
                        </dd>
                      </div>
                    </dl>
                  </header>
                  <section
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "26px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                        gap: "20px",
                        flexWrap: "wrap",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            color: "#8e8e9c",
                          }}
                        >
                          {copy.CaseStudy.InteractiveAgentWorkflow}
                        </span>
                        <h3
                          style={{
                            margin: "0",
                            fontFamily: "var(--disp)",
                            fontWeight: "600",
                            fontSize: "40px",
                            letterSpacing: "-0.04em",
                            lineHeight: "1",
                          }}
                        >
                          {copy.CaseStudy.FollowOneRequest}
                        </h3>
                      </div>
                      <button
                        type={"button"}
                        className={"btn-primary"}
                        onClick={v.runFlow}
                        data-cursor-label={"Run"}
                        style={{
                          height: "52px",
                          padding: "0 24px",
                          borderRadius: "999px",
                          border: "0",
                          background: "#2ee6f6",
                          color: "#041014",
                          font: '600 15px "Inter", system-ui, sans-serif',
                          cursor: "pointer",
                        }}
                      >
                        {copy.CaseStudy.RunARequest}
                      </button>
                    </div>
                    <div
                      style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}
                    >
                      <div
                        style={{
                          flex: "1.4 1 520px",
                          minWidth: "0",
                          padding: "28px",
                          borderRadius: "24px",
                          background: "#0a0a0d",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "24px",
                        }}
                      >
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns:
                              "repeat( auto-fit, minmax(min(120px, 100%), 1fr) )",
                            gap: "12px",
                          }}
                        >
                          <div
                            className={v.fChat}
                            style={{
                              padding: "18px",
                              borderRadius: "16px",
                              border: "1px solid rgba(255, 255, 255, 0.14)",
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: "var(--mono)",
                                fontSize: "12px",
                                color: "#8e8e9c",
                              }}
                            >
                              {copy.CaseStudy.item01UI}
                            </span>
                            <span style={{ fontWeight: "600" }}>
                              {copy.CaseStudy.ChatInterface}
                            </span>
                          </div>
                          <div
                            className={v.fAgent}
                            style={{
                              padding: "18px",
                              borderRadius: "16px",
                              border: "1px solid rgba(255, 255, 255, 0.14)",
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: "var(--mono)",
                                fontSize: "12px",
                                color: "#8e8e9c",
                              }}
                            >
                              {copy.CaseStudy.item02Reasoning}
                            </span>
                            <span style={{ fontWeight: "600" }}>
                              {copy.CaseStudy.Agent}
                            </span>
                          </div>
                          <div
                            className={v.fMcp}
                            style={{
                              padding: "18px",
                              borderRadius: "16px",
                              border: "1px solid rgba(255, 255, 255, 0.14)",
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: "var(--mono)",
                                fontSize: "12px",
                                color: "#8e8e9c",
                              }}
                            >
                              {copy.CaseStudy.item03Tools}
                            </span>
                            <span style={{ fontWeight: "600" }}>
                              {copy.CaseStudy.MCPConnectors}
                            </span>
                          </div>
                          <div
                            className={v.fData}
                            style={{
                              padding: "18px",
                              borderRadius: "16px",
                              border: "1px solid rgba(255, 255, 255, 0.14)",
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: "var(--mono)",
                                fontSize: "12px",
                                color: "#8e8e9c",
                              }}
                            >
                              {copy.CaseStudy.item04Sources}
                            </span>
                            <span style={{ fontWeight: "600" }}>
                              {copy.CaseStudy.EnterpriseData}
                            </span>
                          </div>
                        </div>
                        <div
                          style={{
                            height: "2px",
                            borderRadius: "2px",
                            background: "rgba(255, 255, 255, 0.1)",
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              height: "100%",
                              background: "#2ee6f6",
                              transition: "width 0.4s ease",
                              width: v.flowPct + "%",
                            }}
                          />
                        </div>
                        <p
                          aria-live={"polite"}
                          style={{
                            margin: "0",
                            fontSize: "17px",
                            lineHeight: "1.55",
                            color: "#ececf1",
                            minHeight: "3.1em",
                          }}
                        >
                          {v.flowTxt}
                        </p>
                        <span style={{ fontSize: "13px", color: "#8e8e9c" }}>
                          {copy.CaseStudy.IllustrativeWalkthroughOfTheArchit}
                        </span>
                      </div>
                      <div
                        style={{
                          flex: "1 1 380px",
                          minWidth: "0",
                          padding: "22px",
                          borderRadius: "24px",
                          background: "#0a0a0d",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "14px",
                          minHeight: "360px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#8e8e9c",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {copy.CaseStudy.ChatPreview}
                        </span>
                        <span
                          style={{
                            alignSelf: "flex-end",
                            maxWidth: "80%",
                            padding: "12px 16px",
                            borderRadius: "16px 16px 4px 16px",
                            background: "#1c1e26",
                            fontSize: "15px",
                          }}
                        >
                          {copy.CaseStudy.MapOurOrderPipeline}
                        </span>
                        <span
                          style={{
                            alignSelf: "flex-start",
                            maxWidth: "90%",
                            padding: "12px 16px",
                            borderRadius: "16px 16px 16px 4px",
                            background: "rgba(255, 255, 255, 0.05)",
                            fontSize: "15px",
                            color: "#b4b4c2",
                            minHeight: "44px",
                          }}
                        >
                          {v.chatStream}
                        </span>
                        {v.showDiagram && (
                          <>
                            <div
                              className={"cs-rise"}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                flexWrap: "wrap",
                                padding: "16px",
                                borderRadius: "16px",
                                border: "1px solid rgba(46, 230, 246, 0.25)",
                                background: "rgba(46, 230, 246, 0.04)",
                              }}
                            >
                              <span
                                style={{
                                  padding: "8px 12px",
                                  borderRadius: "10px",
                                  border: "1px solid #2ee6f6",
                                  fontSize: "13px",
                                  fontWeight: "600",
                                }}
                              >
                                {copy.CaseStudy.Order}
                              </span>
                              <span
                                aria-hidden={"true"}
                                style={{ color: "#2ee6f6" }}
                              >
                                {copy.CaseStudy.symbol2}
                              </span>
                              <span
                                style={{
                                  padding: "8px 12px",
                                  borderRadius: "10px",
                                  border: "1px solid #2ee6f6",
                                  fontSize: "13px",
                                  fontWeight: "600",
                                }}
                              >
                                {copy.CaseStudy.Validate}
                              </span>
                              <span
                                aria-hidden={"true"}
                                style={{ color: "#2ee6f6" }}
                              >
                                {copy.CaseStudy.symbol2}
                              </span>
                              <span
                                style={{
                                  padding: "8px 12px",
                                  borderRadius: "10px",
                                  border: "1px solid #2ee6f6",
                                  background: "rgba(46, 230, 246, 0.14)",
                                  fontSize: "13px",
                                  fontWeight: "600",
                                }}
                              >
                                {copy.CaseStudy.Agent}
                              </span>
                              <span
                                aria-hidden={"true"}
                                style={{ color: "#2ee6f6" }}
                              >
                                {copy.CaseStudy.symbol2}
                              </span>
                              <span
                                style={{
                                  padding: "8px 12px",
                                  borderRadius: "10px",
                                  border: "1px solid #2ee6f6",
                                  fontSize: "13px",
                                  fontWeight: "600",
                                }}
                              >
                                {copy.CaseStudy.CRM}
                              </span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </section>
                  <section
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "40px 80px",
                    }}
                  >
                    <h3
                      style={{
                        flex: "1 1 240px",
                        margin: "0",
                        fontFamily: "var(--disp)",
                        fontWeight: "600",
                        fontSize: "40px",
                        letterSpacing: "-0.04em",
                        lineHeight: "1",
                      }}
                    >
                      {copy.CaseStudy.WhatIWorkOn}
                    </h3>
                    <div
                      style={{
                        flex: "2.5 1 560px",
                        display: "grid",
                        gridTemplateColumns:
                          "repeat( auto-fit, minmax(min(240px, 100%), 1fr) )",
                        gap: "14px",
                      }}
                    >
                      <div
                        style={{
                          padding: "26px",
                          borderRadius: "20px",
                          background: "#0b0b10",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#2ee6f6",
                          }}
                        >
                          {copy.CaseStudy.item01}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--disp)",
                            fontSize: "22px",
                            fontWeight: "600",
                          }}
                        >
                          {copy.CaseStudy.ChatInterfaces}
                        </span>
                        <span
                          style={{
                            fontSize: "15px",
                            color: "#b4b4c2",
                            lineHeight: "1.55",
                          }}
                        >
                          {copy.CaseStudy.TheFrontEndWherePeopleTalkToAIAgen}
                        </span>
                      </div>
                      <div
                        style={{
                          padding: "26px",
                          borderRadius: "20px",
                          background: "#0b0b10",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#2ee6f6",
                          }}
                        >
                          {copy.CaseStudy.item02}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--disp)",
                            fontSize: "22px",
                            fontWeight: "600",
                          }}
                        >
                          {copy.CaseStudy.JavaScriptSDKs}
                        </span>
                        <span
                          style={{
                            fontSize: "15px",
                            color: "#b4b4c2",
                            lineHeight: "1.55",
                          }}
                        >
                          {copy.CaseStudy.SDKsForBringingThePlatformIntoOthe}
                        </span>
                      </div>
                      <div
                        style={{
                          padding: "26px",
                          borderRadius: "20px",
                          background: "#0b0b10",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#2ee6f6",
                          }}
                        >
                          {copy.CaseStudy.item03}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--disp)",
                            fontSize: "22px",
                            fontWeight: "600",
                          }}
                        >
                          {copy.CaseStudy.MCPIntegrations}
                        </span>
                        <span
                          style={{
                            fontSize: "15px",
                            color: "#b4b4c2",
                            lineHeight: "1.55",
                          }}
                        >
                          {copy.CaseStudy.ConnectorsThatLetAgentsWorkWithEnt}
                        </span>
                      </div>
                      <div
                        style={{
                          padding: "26px",
                          borderRadius: "20px",
                          background: "#0b0b10",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--mono)",
                            fontSize: "12px",
                            color: "#2ee6f6",
                          }}
                        >
                          {copy.CaseStudy.item04}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--disp)",
                            fontSize: "22px",
                            fontWeight: "600",
                          }}
                        >
                          {copy.CaseStudy.LiveMermaidRendering}
                        </span>
                        <span
                          style={{
                            fontSize: "15px",
                            color: "#b4b4c2",
                            lineHeight: "1.55",
                          }}
                        >
                          {copy.CaseStudy.DiagramsThatRenderWhileTheResponse}
                        </span>
                      </div>
                    </div>
                  </section>
                  <section
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "40px 80px",
                    }}
                  >
                    <h3
                      style={{
                        flex: "1 1 240px",
                        margin: "0",
                        fontFamily: "var(--disp)",
                        fontWeight: "600",
                        fontSize: "40px",
                        letterSpacing: "-0.04em",
                        lineHeight: "1",
                      }}
                    >
                      {copy.CaseStudy.ChallengesLearnings}
                    </h3>
                    <p
                      style={{
                        flex: "2.5 1 560px",
                        margin: "0",
                        fontSize: "18px",
                        lineHeight: "1.7",
                        color: "#b4b4c2",
                      }}
                    >
                      {copy.CaseStudy.ADDYOURNOTESWhatWasHardestToBuildT2}
                    </p>
                  </section>
                  <button
                    type={"button"}
                    onClick={v.openPhysio}
                    data-cursor-label={"Next"}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                      gap: "24px",
                      padding: "40px 0 0",
                      border: "0",
                      borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                      background: "transparent",
                      color: "#ececf1",
                      cursor: "pointer",
                      textAlign: "left",
                      font: "inherit",
                    }}
                  >
                    <span
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--mono)",
                          fontSize: "12px",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: "#8e8e9c",
                        }}
                      >
                        {copy.CaseStudy.NextCaseStudy}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--disp)",
                          fontWeight: "600",
                          fontSize: "clamp(40px, 6vw, 88px)",
                          letterSpacing: "-0.045em",
                          lineHeight: "0.95",
                        }}
                      >
                        {copy.CaseStudy.PhysioFlow}
                      </span>
                    </span>
                    <span
                      aria-hidden={"true"}
                      style={{ fontSize: "48px", color: "#2ee6f6" }}
                    >
                      {copy.CaseStudy.symbol2}
                    </span>
                  </button>
                </article>
              </>
            )}
          </div>
        </>
      )}
    </>
  );
}
export function Terminal({ v }) {
  return (
    <>
      {v.termOpen && (
        <>
          <div
            role={"dialog"}
            aria-label={copy.Terminal.Terminal}
            className={"panel-in sheet"}
            style={{
              position: "fixed",
              right: "24px",
              bottom: "96px",
              zIndex: "97",
              width: "min(620px, calc(100vw - 32px))",
              height: "min(440px, 64vh)",
              background: "rgba(10, 10, 13, 0.94)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: "20px",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              boxShadow: "0 30px 80px -20px rgba(0, 0, 0, 0.85)",
              color: "#ececf1",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                padding: "10px 10px 10px 16px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontFamily: "var(--mono)",
                  fontSize: "12px",
                  color: "#8e8e9c",
                }}
              >
                <span
                  aria-hidden={"true"}
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#2ee6f6",
                  }}
                />
                {copy.Terminal.shivamPortfolio}
              </span>
              <button
                type={"button"}
                className={"dock-btn"}
                onClick={v.toggleTerm}
                aria-label={copy.Terminal.CloseTerminal}
              >
                {copy.Terminal.symbol}
              </button>
            </div>
            <div
              data-term-body={""}
              data-lenis-prevent={""}
              onWheel={v.stopWheel}
              style={{
                flex: "1",
                overflowY: "auto",
                overscrollBehavior: "contain",
                padding: "14px 18px",
                fontFamily: "var(--mono)",
                fontSize: "13px",
                lineHeight: "1.65",
              }}
            >
              {v.termLines.map((l, index) => (
                <Fragment key={index}>
                  <div
                    style={{
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                      color: l.color,
                    }}
                  >
                    {l.text}
                  </div>
                </Fragment>
              ))}
            </div>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "12px 18px",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                fontFamily: "var(--mono)",
                fontSize: "14px",
              }}
            >
              <span aria-hidden={"true"} style={{ color: "#2ee6f6" }}>
                {copy.Terminal.symbol2}
              </span>
              <input
                data-term-input={""}
                aria-label={copy.Terminal.TerminalCommand}
                value={v.termInput}
                onChange={v.onTermInput}
                onKeyDown={v.onTermKey}
                autoComplete={"off"}
                spellCheck={"false"}
                placeholder={copy.Terminal.typeHelp}
                style={{
                  flex: "1",
                  minWidth: "0",
                  height: "32px",
                  background: "transparent",
                  border: "0",
                  outline: "none",
                  color: "#ececf1",
                  fontFamily: "var(--mono)",
                  fontSize: "14px",
                }}
              />
            </label>
          </div>
        </>
      )}
    </>
  );
}
export function Assistant({ v }) {
  return (
    <>
      {v.aiOpen && (
        <>
          <div
            role={"dialog"}
            aria-label={copy.Assistant.PortfolioAssistant}
            className={"panel-in sheet"}
            style={{
              position: "fixed",
              right: "24px",
              bottom: "96px",
              zIndex: "97",
              width: "min(440px, calc(100vw - 32px))",
              height: "min(600px, 72vh)",
              background: "rgba(10, 10, 13, 0.95)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: "22px",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              boxShadow: "0 30px 80px -20px rgba(0, 0, 0, 0.85)",
              color: "#ececf1",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "12px",
                padding: "16px 12px 14px 20px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <div
                style={{ display: "flex", flexDirection: "column", gap: "4px" }}
              >
                <span
                  style={{
                    fontFamily: "var(--disp)",
                    fontSize: "20px",
                    fontWeight: "600",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {copy.Assistant.AskAboutShivam}
                </span>
                <span style={{ fontSize: "12px", color: "#8e8e9c" }}>
                  {copy.Assistant.AnswersComeOnlyFromThisPortfolioSC}
                </span>
              </div>
              <button
                type={"button"}
                className={"dock-btn"}
                onClick={v.toggleAi}
                aria-label={copy.Assistant.CloseAssistant}
              >
                {copy.Assistant.symbol}
              </button>
            </div>
            <div
              data-ai-body={""}
              data-lenis-prevent={""}
              onWheel={v.stopWheel}
              aria-live={"polite"}
              style={{
                flex: "1",
                overflowY: "auto",
                overscrollBehavior: "contain",
                padding: "16px 18px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {v.aiMsgs.map((m, index) => (
                <Fragment key={index}>
                  <div
                    style={{
                      maxWidth: "86%",
                      padding: "12px 15px",
                      borderRadius: "16px",
                      fontSize: "15px",
                      lineHeight: "1.55",
                      whiteSpace: "pre-wrap",
                      alignSelf: m.align,
                      background: m.bg,
                      color: m.color,
                    }}
                  >
                    {m.text}
                  </div>
                </Fragment>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
                padding: "0 18px 12px",
              }}
            >
              {v.aiSugg.map((s, index) => (
                <Fragment key={index}>
                  <button
                    type={"button"}
                    className={"chip"}
                    onClick={s.pick}
                    style={{
                      minHeight: "36px",
                      padding: "6px 12px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255, 255, 255, 0.16)",
                      background: "transparent",
                      color: "#b4b4c2",
                      font: '500 13px "Inter", system-ui, sans-serif',
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    {s.q}
                  </button>
                </Fragment>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                gap: "10px",
                padding: "12px 14px 14px 18px",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <label
                htmlFor={"ai-input"}
                style={{
                  position: "absolute",
                  width: "1px",
                  height: "1px",
                  overflow: "hidden",
                  clip: "rect(0 0 0 0)",
                }}
              >
                {copy.Assistant.YourQuestion}
              </label>
              <input
                id={"ai-input"}
                data-ai-input={""}
                value={v.aiInput}
                onChange={v.onAiInput}
                onKeyDown={v.onAiKey}
                placeholder={copy.Assistant.AskAboutProjectsSkillsExperience}
                autoComplete={"off"}
                style={{
                  flex: "1",
                  minWidth: "0",
                  height: "46px",
                  padding: "0 16px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  background: "#060608",
                  color: "#ececf1",
                  font: '400 15px "Inter", system-ui, sans-serif',
                  outline: "none",
                }}
              />
              <button
                type={"button"}
                onClick={v.sendAi}
                aria-label={copy.Assistant.SendQuestion}
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "50%",
                  border: "0",
                  background: "#2ee6f6",
                  color: "#041014",
                  fontSize: "18px",
                  cursor: "pointer",
                }}
              >
                {copy.Assistant.symbol2}
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
export function Dock({ v }) {
  return (
    <>
      <div
        role={"toolbar"}
        aria-label={copy.Dock.Extras}
        className={"dock"}
        style={{
          position: "fixed",
          right: "24px",
          bottom: "24px",
          zIndex: "96",
          display: "flex",
          gap: "4px",
          padding: "6px",
          borderRadius: "999px",
          background: "rgba(12, 12, 16, 0.78)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <button
          type={"button"}
          className={"dock-btn"}
          onClick={v.toggleAi}
          aria-label={copy.Dock.AskThePortfolioAssistant}
          data-cursor-label={"Ask"}
        >
          <svg
            aria-hidden={"true"}
            width={"18"}
            height={"18"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
          >
            <path
              d={
                "M12 3l1.8 4.9L19 9.7l-4.2 3 1.4 5.3L12 15l-4.2 3 1.4-5.3L5 9.7l5.2-1.8z"
              }
            />
          </svg>
          <span className={"hide-sm"}>{copy.Dock.AskAI}</span>
        </button>
        <button
          type={"button"}
          className={"dock-btn"}
          onClick={v.toggleTerm}
          aria-label={copy.Dock.OpenTerminal}
          data-cursor-label={"Terminal"}
        >
          <svg
            aria-hidden={"true"}
            width={"18"}
            height={"18"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"1.8"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
          >
            <path d={"M4 17l6-5-6-5"} />
            <path d={"M12 19h8"} />
          </svg>
        </button>
        <button
          type={"button"}
          className={"dock-btn"}
          onClick={v.toggleSound}
          aria-label={v.soundLabel}
          aria-pressed={v.soundOn}
          data-cursor-label={"Sound"}
        >
          {v.soundOn && (
            <>
              <svg
                aria-hidden={"true"}
                width={"18"}
                height={"18"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"#2EE6F6"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
              >
                <path d={"M3 12h2M7 8v8M11 5v14M15 8v8M19 10v4"} />
              </svg>
            </>
          )}
          {v.soundOff && (
            <>
              <svg
                aria-hidden={"true"}
                width={"18"}
                height={"18"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
              >
                <path d={"M3 12h18"} />
              </svg>
            </>
          )}
        </button>
      </div>
    </>
  );
}
export function Toast({ v }) {
  return (
    <>
      <div
        aria-live={"polite"}
        style={{
          position: "fixed",
          left: "50%",
          bottom: "96px",
          transform: "translateX(-50%)",
          zIndex: "210",
          transition: "opacity 0.3s ease",
          pointerEvents: "none",
          padding: "12px 18px",
          borderRadius: "999px",
          background: "#ececf1",
          color: "#060608",
          fontSize: "14px",
          fontWeight: "500",
          whiteSpace: "nowrap",
          opacity: v.toastOn,
        }}
      >
        {v.toast}
      </div>
    </>
  );
}
export function TransitionCanvas({ v }) {
  return (
    <>
      <canvas
        data-scene={"fx"}
        ref={v.fxRef}
        aria-hidden={"true"}
        style={{
          left: "0",
          width: "100%",
          zIndex: "180",
          pointerEvents: "none",
          visibility: "hidden",
          position: v.ov.pos,
          top: v.ov.fxTop,
          height: v.ov.fxH,
        }}
      />
    </>
  );
}
export function Loader({ v }) {
  return (
    <>
      {v.showLoader && (
        <>
          <div
            data-loader={""}
            className={"loader"}
            role={"status"}
            aria-label={copy.Loader.LoadingThePortfolio}
            style={{
              position: "fixed",
              left: "0",
              top: "0",
              width: "100%",
              height: "min(100vh, 1400px)",
              zIndex: "200",
              background: "#060608",
              color: "#ececf1",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "32px var(--pad)",
              clipPath: "inset(0% 0% 0% 0%)",
            }}
          >
            <div
              data-ld-fade={""}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <span
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <span
                  aria-hidden={"true"}
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "12px",
                    display: "grid",
                    placeItems: "center",
                    background: "#ececf1",
                    color: "#060608",
                    fontFamily: "var(--disp)",
                    fontWeight: "800",
                    fontSize: "16px",
                    letterSpacing: "-0.04em",
                  }}
                >
                  {copy.Loader.SS}
                </span>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#8e8e9c",
                  }}
                >
                  {copy.Loader.ShivamSwamiPortfolio2026}
                </span>
              </span>
              <button
                type={"button"}
                className={""}
                onClick={v.skipIntro}
                style={{
                  height: "44px",
                  padding: "0 18px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  background: "transparent",
                  color: "#ececf1",
                  fontFamily: "var(--mono)",
                  fontSize: "12px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                {copy.Loader.SkipIntro}
              </button>
            </div>
            <div
              data-ld-fade={""}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: "24px",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#2ee6f6",
                  }}
                >
                  {copy.Loader.GenerativeAIAgenticAIFullStackEngi}
                </span>
                <span
                  style={{
                    fontFamily: "var(--disp)",
                    fontWeight: "600",
                    fontSize: "clamp(36px, 4.6vw, 68px)",
                    letterSpacing: "-0.04em",
                    lineHeight: "1",
                  }}
                >
                  {copy.Loader.BuildingTheInterfaces}
                  <br />
                  {copy.Loader.wherePeopleMeetAI}
                </span>
              </div>
              <span
                style={{
                  fontFamily: "var(--disp)",
                  fontWeight: "300",
                  fontSize: "clamp(96px, 15vw, 230px)",
                  lineHeight: "0.8",
                  letterSpacing: "-0.06em",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {v.loadPct}
                <span style={{ fontSize: "0.3em", color: "#2ee6f6" }}>
                  {copy.Loader.symbol}
                </span>
              </span>
            </div>
            <div
              data-ld-fade={""}
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <div
                style={{
                  height: "1px",
                  background: "rgba(255, 255, 255, 0.12)",
                }}
              >
                <div
                  style={{
                    height: "1px",
                    background: "#2ee6f6",
                    width: v.loadPct + "%",
                  }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "16px",
                  flexWrap: "wrap",
                  fontFamily: "var(--mono)",
                  fontSize: "12px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#8e8e9c",
                }}
              >
                <span>{copy.Loader.Compiling3DScenesShaders}</span>
                <span>{copy.Loader.AllContentIsAlreadyOnThePage}</span>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
export function Cursor({ v }) {
  return (
    <>
      <div
        data-cursor={""}
        aria-hidden={"true"}
        style={{
          position: "fixed",
          left: "0",
          top: "0",
          width: "38px",
          height: "38px",
          margin: "-19px 0 0 -19px",
          border: "1px solid rgba(46, 230, 246, 0.85)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: "230",
          opacity: "0",
          transform: "translate3d(-100px, -100px, 0)",
          transition: "opacity 0.3s ease, background 0.25s ease",
          willChange: "transform",
          display: "grid",
          placeItems: "center",
          background: "rgba(6, 6, 8, 0.35)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
        }}
      >
        {v.hasCursorLabel && (
          <>
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: "10.5px",
                fontWeight: "500",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#ececf1",
                whiteSpace: "nowrap",
              }}
            >
              {v.cursorLabel}
            </span>
          </>
        )}
      </div>
    </>
  );
}
export function CursorDot() {
  return (
    <>
      <div data-cursor-dot={""} aria-hidden={"true"} />
    </>
  );
}

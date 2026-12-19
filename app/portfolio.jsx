"use client";
import { Component, createRef } from "react";
import dynamic from "next/dynamic";
import { messages, KB, answerQ, TERM_CMDS, resumeFile, FLOW_TXT } from "./data";
import * as UI from "./sections";
const Experience = dynamic(() => import("./experience"), { ssr: false });
export default class Portfolio extends Component {
  state = {
    scrollMode: true,
    loading: true,
    idx: 0,
    fills: [0, 0, 0],
    nav: "home",
    cs: null,
    flowStep: 0,
    aiMsgs: null,
    termLines: null,
    eco: null,
    loadPct: 0,
    flowRunning: false,
    chatStream: "",
    termOpen: false,
    termInput: "",
    aiOpen: false,
    aiInput: "",
    aiBusy: false,
    sound: false,
    cursorLabel: "",
    toast: "",
    mapFull: false,
    ovTop: 0,
    menuOpen: false,
  };
  menuButton = createRef();
  _el_hero = null;
  _el_show = null;
  _el_eco = null;
  _el_fx = null;
  _jump = null;
  _sfx = null;
  _toggleSound = null;
  _lenis = null;
  _transition = null;
  _quality = null;
  _heroIntro = null;
  _gsap = null;
  _fxReveal = null;
  _raf = null;
  _onMode = null;
  render() {
    const v = this.renderVals();
    return (
      <div
        id="top"
        style={{
          background: "#060608",
          color: "#ececf1",
          fontFamily: "var(--body)",
          fontSize: 16,
          lineHeight: 1.55,
          overflowX: "clip",
        }}
      >
        <UI.Navigation v={v} />
        <UI.Drawer v={v} />
        <UI.Hero
          heroRef={v.heroRef}
          resumeUrl={v.resumeUrl}
          openResume={v.openResume}
        />
        <UI.Marquee />
        <UI.About tlPrev={v.tlPrev} tlNext={v.tlNext} />
        <UI.Skills
          mapClass={v.mapClass}
          mapWheel={v.mapWheel}
          ecoRef={v.ecoRef}
          ecoKind={v.ecoKind}
          ecoName={v.ecoName}
          ecoDesc={v.ecoDesc}
          toggleMap={v.toggleMap}
          mapLabel={v.mapLabel}
        />
        <UI.Projects v={v} />
        <UI.Contact copyEmail={v.copyEmail} sendMessage={v.sendMessage} />
        <UI.CaseStudy v={v} />
        <UI.Terminal v={v} />
        <UI.Assistant v={v} />
        <UI.Dock
          toggleAi={v.toggleAi}
          toggleTerm={v.toggleTerm}
          toggleSound={v.toggleSound}
          soundLabel={v.soundLabel}
          soundOn={v.soundOn}
          soundOff={v.soundOff}
        />
        <UI.Toast v={v} />
        <UI.TransitionCanvas v={v} />
        <UI.Loader v={v} />
        <UI.Cursor v={v} />
        <UI.CursorDot />
        <Experience owner={this} />
      </div>
    );
  }
  _st() {
    return this.state;
  }
  renderVals() {
    var self = this;
    if (!this._h) this._makeHandlers();
    var st = this._st();
    var resumeUrl = "/" + resumeFile;
    this._resumeUrl = resumeUrl;
    var idx = st.idx || 0;
    var blk = function (i) {
      return {
        op: i === idx ? 1 : 0,
        ty: i === idx ? 0 : i < idx ? -28 : 28,
        pe: i === idx ? "auto" : "none",
      };
    };
    var fills = st.fills || [0, 0, 0];
    var rail = function (j) {
      return {
        w: Math.round(fills[j] * 100),
        c: idx === j + 1 ? "#2EE6F6" : fills[j] >= 1 ? "#ECECF1" : "#8E8E9C",
      };
    };
    var active = st.nav || "home",
      nav = {};
    ["home", "about", "skills", "projects", "contact"].forEach(function (k) {
      nav[k] = active === k ? "is-active" : "";
    });
    var cs = st.cs || null;
    var fs = st.flowStep || 0;
    var flowNode = function (n) {
      var on =
        {
          1: "chat",
          2: "agent",
          3: "mcp",
          4: "data",
          5: "agent",
          6: "chat",
          7: "chat",
          8: "chat",
        }[fs] === n;
      return on ? "fl-node is-on" : "fl-node";
    };

    var aiMsgs = (
      st.aiMsgs || [
        {
          who: "ai",
          text: messages.assistantIntro,
        },
      ]
    ).map(function (m) {
      return {
        text: m.text,
        align: m.who === "me" ? "flex-end" : "flex-start",
        bg: m.who === "me" ? "#2EE6F6" : "rgba(255,255,255,0.06)",
        color: m.who === "me" ? "#041014" : "#ECECF1",
      };
    });
    var sugg = [
      messages.askWork,
      messages.askPhysio,
      messages.askStack,
      messages.askContact,
    ].map(function (q) {
      return {
        q: q,
        pick: function () {
          self._askAi(q);
        },
      };
    });
    var termLines = (
      st.termLines || [
        {
          t: messages.terminalIntro,
          c: "#8E8E9C",
        },
      ]
    ).map(function (l) {
      return { text: l.t, color: l.c || "#ECECF1" };
    });
    var eco = st.eco || null;
    return {
      heroRef: this._h.refHero,
      showRef: this._h.refShow,
      ecoRef: this._h.refEco,
      fxRef: this._h.refFx,
      resumeUrl: resumeUrl,
      openResume: this._h.openResume,
      pinH: st.scrollMode ? "5600px" : "auto",
      panelH: st.scrollMode ? "calc(100svh - var(--navh))" : "880px",
      counter: idx >= 1 && idx <= 3 ? "0" + idx : idx > 3 ? "03" : "00",
      b0: blk(0),
      b1: blk(1),
      b2: blk(2),
      b3: blk(3),
      b4: blk(4),
      r1: rail(0),
      r2: rail(1),
      r3: rail(2),
      nav: nav,
      jump1: this._h.j1,
      jump2: this._h.j2,
      jump3: this._h.j3,
      showLoader: st.loading !== false,
      loadPct: st.loadPct || 0,
      skipIntro: this._h.skipIntro,
      csOpen: !!cs,
      csPhysio: cs === "physio",
      csAthlete: cs === "athlete",
      csFluid: cs === "fluid",
      openPhysio: this._h.openPhysio,
      openAthlete: this._h.openAthlete,
      openFluid: this._h.openFluid,
      closeCase: this._h.closeCase,
      caseKey: this._h.caseKey,
      flowTxt: FLOW_TXT[fs],
      runFlow: this._h.runFlow,
      flowRunning: !!st.flowRunning,
      fChat: flowNode("chat"),
      fAgent: flowNode("agent"),
      fMcp: flowNode("mcp"),
      fData: flowNode("data"),
      chatStream: st.chatStream || "",
      showDiagram: fs >= 7,
      flowPct: Math.round((fs / 8) * 100),
      termOpen: !!st.termOpen,
      toggleTerm: this._h.toggleTerm,
      termLines: termLines,
      termInput: st.termInput || "",
      onTermInput: this._h.onTermInput,
      onTermKey: this._h.onTermKey,
      aiOpen: !!st.aiOpen,
      toggleAi: this._h.toggleAi,
      aiMsgs: aiMsgs,
      aiInput: st.aiInput || "",
      onAiInput: this._h.onAiInput,
      onAiKey: this._h.onAiKey,
      sendAi: this._h.sendAi,
      aiSugg: sugg,
      aiBusy: !!st.aiBusy,
      soundOn: !!st.sound,
      soundOff: !st.sound,
      soundLabel: st.sound ? messages.soundOn : messages.soundOff,
      toggleSound: this._h.toggleSound,
      cursorLabel: st.cursorLabel || "",
      hasCursorLabel: !!st.cursorLabel,
      toast: st.toast || "",
      toastOn: st.toast ? 1 : 0,
      ecoHas: !!eco,
      ecoName: eco ? eco.name : messages.pickNode,
      ecoKind: eco ? eco.kind : messages.mapTitle,
      ecoDesc: eco ? eco.desc : messages.mapHelp,
      mapClass: st.mapFull
        ? st.scrollMode
          ? "eco-panel eco-full"
          : "eco-panel eco-tall"
        : "eco-panel",
      mapWheel: this._h.mapWheel,
      stopWheel: this._h.stopWheel,
      ov: st.scrollMode
        ? {
            pos: "fixed",
            top: "0px",
            bottom: "0px",
            h: "auto",
            fxTop: "0px",
            fxH: "100vh",
          }
        : {
            pos: "absolute",
            top: (st.ovTop || 0) + "px",
            bottom: "auto",
            h: "900px",
            fxTop: (st.ovTop || 0) + "px",
            fxH: "900px",
          },
      toggleMap: this._h.toggleMap,
      mapLabel: st.mapFull ? messages.closeMap : messages.fullScreen,
      copyEmail: this._h.copyEmail,
      sendMessage: this._h.sendMessage,
      tlPrev: this._h.tlPrev,
      tlNext: this._h.tlNext,
      menuOpen: !!st.menuOpen,
      menuClosed: !st.menuOpen,
      menuButton: this.menuButton,
      menuLabel: st.menuOpen ? messages.closeMenu : messages.openMenu,
      toggleMenu: this._h.toggleMenu,
      closeMenu: this._h.closeMenu,
      menuAi: this._h.menuAi,
      menuTerm: this._h.menuTerm,
      menuKey: this._h.menuKey,
      openResumeMenu: this._h.openResumeMenu,
    };
  }

  _makeHandlers() {
    var self = this;
    var open = function (id) {
      return function (e) {
        self._openCase(id, e);
      };
    };
    this._h = {
      refHero: function (el) {
        if (el) self._el_hero = el;
      },
      refShow: function (el) {
        if (el) self._el_show = el;
      },
      refEco: function (el) {
        if (el) self._el_eco = el;
      },
      refFx: function (el) {
        if (el) self._el_fx = el;
      },
      openResume: function () {
        try {
          window.open(self._resumeUrl, "_blank", "noopener");
        } catch (e) {}
      },
      j1: function () {
        if (self._jump) self._jump(0.33);
      },
      j2: function () {
        if (self._jump) self._jump(0.59);
      },
      j3: function () {
        if (self._jump) self._jump(0.85);
      },
      skipIntro: function () {
        self._endLoader(true);
      },
      openPhysio: open("physio"),
      openAthlete: open("athlete"),
      openFluid: open("fluid"),
      closeCase: function (e) {
        self._closeCase(e);
      },
      caseKey: function (e) {
        if (e.key === "Escape") {
          e.preventDefault();
          self._closeCase();
        }
      },
      runFlow: function () {
        self._runFlow();
      },
      toggleTerm: function () {
        var o = !self._st().termOpen;
        self.setState({ termOpen: o, aiOpen: false });
        self._sfx && self._sfx("open");
        if (o) self._focusLater("[data-term-input]");
      },
      onTermInput: function (e) {
        self.setState({ termInput: e.target.value });
      },
      onTermKey: function (e) {
        self._termKey(e);
      },
      toggleAi: function () {
        var o = !self._st().aiOpen;
        self.setState({ aiOpen: o, termOpen: false });
        self._sfx && self._sfx("open");
        if (o) self._focusLater("[data-ai-input]");
      },
      onAiInput: function (e) {
        self.setState({ aiInput: e.target.value });
      },
      onAiKey: function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          self._askAi(self._st().aiInput);
        }
        if (e.key === "Escape") self.setState({ aiOpen: false });
      },
      sendAi: function () {
        self._askAi(self._st().aiInput);
      },
      toggleSound: function () {
        self._toggleSound && self._toggleSound();
      },
      toggleMap: function () {
        var f = !self._st().mapFull;
        self.setState({ mapFull: f });
        self._lockPage(f && self._scrollMode);
      },
      stopWheel: function (e) {
        e.stopPropagation();
      },
      mapWheel: function (e) {
        if (self._st().mapFull) {
          e.stopPropagation();
        }
      },
      copyEmail: function () {
        self._copy(KB.email, messages.copiedEmail);
      },
      sendMessage: function (e) {
        self._sendMessage(e);
      },
      toggleMenu: function () {
        var o = !self._st().menuOpen;
        self.setState({ menuOpen: o });
        self._lockPage(o && !!self._scrollMode);
        if (o) self._focusLater("#mobile-menu");
      },
      menuKey: function (e) {
        if (e.key === "Escape") {
          self.setState({ menuOpen: false });
          self._lockPage(false);
        }
      },
      openResumeMenu: function () {
        self.setState({ menuOpen: false });
        self._lockPage(false);
        try {
          window.open(self._resumeUrl, "_blank", "noopener");
        } catch (e) {}
      },
      closeMenu: function () {
        self.setState({ menuOpen: false });
        self._lockPage(false);
      },
      menuAi: function () {
        self.setState({ menuOpen: false, aiOpen: true, termOpen: false });
        self._lockPage(false);
        self._focusLater("[data-ai-input]");
      },
      menuTerm: function () {
        self.setState({ menuOpen: false, termOpen: true, aiOpen: false });
        self._lockPage(false);
        self._focusLater("[data-term-input]");
      },
      tlPrev: function () {
        self._tlScroll(-1);
      },
      tlNext: function () {
        self._tlScroll(1);
      },
    };
  }

  _doc() {
    return (this._el_hero && this._el_hero.ownerDocument) || document;
  }
  _lockPage(on) {
    var de = this._doc().documentElement;
    de.style.overflow = on ? "hidden" : "";
    if (this._lenis) {
      if (on) this._lenis.stop();
      else this._lenis.start();
    }
  }
  _placeOverlay(y) {
    if (this._scrollMode) return;
    var top = Math.max(0, Math.round((y || 0) - 300));
    var max = Math.max(
      0,
      (this._doc().documentElement.scrollHeight || 0) - 900,
    );
    this.setState({ ovTop: Math.min(top, max) });
  }
  _focusLater(sel) {
    var d = this._doc();
    setTimeout(function () {
      var el = d.querySelector(sel);
      if (el) el.focus();
    }, 60);
  }
  _toastMsg(msg) {
    var self = this;
    this.setState({ toast: msg });
    clearTimeout(this._toastT);
    this._toastT = setTimeout(function () {
      self.setState({ toast: "" });
    }, 2400);
  }
  _copy(text, msg) {
    var self = this;
    var done = function () {
      self._toastMsg(msg);
      self._sfx && self._sfx("click");
    };
    try {
      navigator.clipboard.writeText(text).then(done, function () {
        self._toastMsg(text);
      });
    } catch (e) {
      this._toastMsg(text);
    }
  }
  _sendMessage(e) {
    var d = this._doc();
    var v = function (id) {
      var el = d.getElementById(id);
      return el ? el.value.trim() : "";
    };
    var name = v("cf-name"),
      email = v("cf-email"),
      type = v("cf-type"),
      msg = v("cf-msg");
    var subject =
      messages.enquiry +
      (type ? " — " + type : "") +
      (name ? " from " + name : "");
    var body =
      (msg || "") + "\n\n— " + (name || "") + (email ? " (" + email + ")" : "");
    var url =
      "mailto:" +
      KB.email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    var self = this;
    var go = function () {
      try {
        window.location.assign(url);
      } catch (x) {}
      self._toastMsg(messages.draftOpened);
    };
    if (this._transition && e)
      this._transition(e.clientX, e.clientY, go, { sound: "send" });
    else go();
  }
  _tlScroll(dir) {
    var el = this._doc().querySelector("[data-tl-track]");
    if (el)
      el.scrollBy({
        left: dir * Math.min(560, el.clientWidth * 0.8),
        behavior: this._reduce ? "auto" : "smooth",
      });
  }

  _openCase(id, e) {
    var self = this;
    clearInterval(this._flowT);
    var x = e && e.clientX != null ? e.clientX : (window.innerWidth || 1) / 2,
      y = e && e.clientY != null ? e.clientY : (window.innerHeight || 1) / 2;
    if (!this._st().cs) {
      this._placeOverlay(y);
      this._caseTrigger =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
    }
    var go = function () {
      if (!self.state.cs)
        history.pushState({ portfolioCase: true }, "", location.href);
      self.setState({
        cs: id,
        flowStep: 0,
        flowRunning: false,
        chatStream: "",
      });
      self._lockPage(!!self._scrollMode);
      setTimeout(function () {
        var ov = self._doc().querySelector("[data-case]");
        if (ov) {
          ov.scrollTop = 0;
          ov.focus();
        }
      }, 30);
    };
    if (this._transition) this._transition(x, y, go, { sound: "whoosh" });
    else go();
  }
  _closeCase(e) {
    const restoreFocus = () =>
      this._caseTrigger?.focus({ preventScroll: true });
    var self = this;
    var go = function () {
      if (history.state?.portfolioCase) history.back();
      self.setState({ cs: null, flowRunning: false }, restoreFocus);
      clearInterval(self._flowT);
      self._lockPage(false);
    };
    var r = null,
      ov = this._doc().querySelector("[data-case]");
    if (ov) r = ov.getBoundingClientRect();
    var cx = (window.innerWidth || 1) / 2,
      cy = r
        ? r.top + Math.min(r.height, window.innerHeight || r.height) / 2
        : (window.innerHeight || 1) / 2;
    if (this._transition) this._transition(cx, cy, go, { sound: "whoosh" });
    else go();
  }
  _runFlow() {
    var self = this;
    if (this._st().flowRunning) return;
    clearInterval(this._flowT);
    var answer = messages.pipeline;
    if (this._reduce) {
      this.setState({ flowStep: 8, flowRunning: false, chatStream: answer });
      return;
    }
    var step = 0;
    this.setState({ flowStep: 1, flowRunning: true, chatStream: "" });
    this._flowT = setInterval(function () {
      step += 1;
      if (step <= 5) {
        self.setState({ flowStep: Math.min(5, step + 1) });
        self._sfx && self._sfx("tick");
        return;
      }
      var k = step - 5;
      var txt = answer.slice(0, Math.min(answer.length, k * 6));
      if (txt.length < answer.length) {
        self.setState({ flowStep: 6, chatStream: txt });
        return;
      }
      if (self._st().flowStep < 7) {
        self.setState({ flowStep: 7, chatStream: answer });
        return;
      }
      clearInterval(self._flowT);
      self.setState({ flowStep: 8, flowRunning: false });
    }, 420);
  }

  _askAi(q) {
    var self = this;
    q = String(q || "").trim();
    if (!q || this._st().aiBusy) return;
    var msgs = (
      this._st().aiMsgs || [
        {
          who: "ai",
          text: messages.assistantIntro,
        },
      ]
    ).concat([
      { who: "me", text: q },
      { who: "ai", text: "" },
    ]);
    var full = answerQ(q),
      words = full.split(" "),
      i = 0;
    this.setState({ aiMsgs: msgs, aiInput: "", aiBusy: true });
    this._sfx && this._sfx("click");
    clearInterval(this._aiT);
    this._aiT = setInterval(function () {
      i += self._reduce ? words.length : 1;
      var m = self._st().aiMsgs.slice();
      m[m.length - 1] = { who: "ai", text: words.slice(0, i).join(" ") };
      self.setState({ aiMsgs: m });
      var body = self._doc().querySelector("[data-ai-body]");
      if (body) body.scrollTop = body.scrollHeight;
      if (i >= words.length) {
        clearInterval(self._aiT);
        self.setState({ aiBusy: false });
      }
    }, 45);
  }

  _termPrint(lines) {
    var cur = (
      this._st().termLines || [
        {
          t: messages.terminalIntro,
          c: "#8E8E9C",
        },
      ]
    ).concat(lines);
    if (cur.length > 140) cur = cur.slice(cur.length - 140);
    this.setState({ termLines: cur });
    var d = this._doc();
    setTimeout(function () {
      var b = d.querySelector("[data-term-body]");
      if (b) b.scrollTop = b.scrollHeight;
    }, 20);
  }
  _termKey(e) {
    var st = this._st();
    var val = st.termInput || "";
    this._hist = this._hist || [];
    if (this._hi == null) this._hi = this._hist.length;
    if (e.key === "Enter") {
      e.preventDefault();
      this._hist.push(val);
      this._hi = this._hist.length;
      this.setState({ termInput: "" });
      this._termRun(val);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (this._hist.length) {
        this._hi = Math.max(0, this._hi - 1);
        this.setState({ termInput: this._hist[this._hi] || "" });
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      this._hi = Math.min(this._hist.length, this._hi + 1);
      this.setState({ termInput: this._hist[this._hi] || "" });
      return;
    }
    if (e.key === "Escape") {
      this.setState({ termOpen: false });
      return;
    }
    if ((e.key === "l" || e.key === "L") && e.ctrlKey) {
      e.preventDefault();
      this.setState({ termLines: [] });
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      var parts = val.split(" ");
      if (parts.length === 1) {
        var m = TERM_CMDS.filter(function (c) {
          return c.indexOf(parts[0].toLowerCase()) === 0;
        });
        if (m.length === 1) this.setState({ termInput: m[0] + " " });
        else if (m.length > 1)
          this._termPrint([{ t: m.join(messages.tabSpace), c: "#8E8E9C" }]);
      } else if (parts[0] === "open") {
        var rest = parts.slice(1).join(" ").toLowerCase();
        var pm = KB.projects.filter(function (p) {
          return (
            p.id.indexOf(rest) === 0 || p.name.toLowerCase().indexOf(rest) === 0
          );
        });
        if (pm.length === 1) this.setState({ termInput: "open " + pm[0].id });
        else if (pm.length > 1)
          this._termPrint([
            {
              t: pm
                .map(function (p) {
                  return p.id;
                })
                .join(messages.completionSpace),
              c: "#8E8E9C",
            },
          ]);
      }
    }
  }
  _termRun(raw) {
    var self = this;
    var cmd = String(raw || "").trim();
    var out = [{ t: "→ " + cmd, c: "#2EE6F6" }];
    var arg = cmd.split(" ").slice(1).join(" ").trim(),
      c0 = cmd.split(" ")[0].toLowerCase();
    var P = function (t, c) {
      out.push({ t: t, c: c });
    };
    if (!cmd) {
      this._termPrint(out);
      return;
    }
    if (c0 === "help") {
      [
        messages.helpAbout,
        messages.helpProjects,
        messages.helpOpen,
        messages.helpSkills,
        messages.helpExperience,
        messages.helpResume,
        messages.helpContact,
        messages.helpAsk,
        messages.helpSound,
        messages.helpHistory,
      ].forEach(function (l) {
        P(l, "#B4B4C2");
      });
      P(messages.hiddenHint, "#8E8E9C");
    } else if (c0 === "about" || c0 === "whoami") P(answerQ("about"));
    else if (c0 === "projects" || c0 === "ls") {
      KB.projects.forEach(function (p, i) {
        P(
          i + 1 + ". " + p.name + messages.projectDivider + p.stack,
          i < 3 ? "#ECECF1" : "#B4B4C2",
        );
      });
      P(messages.openExample, "#8E8E9C");
    } else if (c0 === "open") {
      var a = arg.toLowerCase(),
        n = parseInt(a, 10);
      var p = !isNaN(n)
        ? KB.projects[n - 1]
        : KB.projects.filter(function (x) {
            return x.id === a || x.name.toLowerCase().indexOf(a) > -1;
          })[0];
      if (!p) P(messages.noMatch + arg + messages.listHint, "#ff9b9b");
      else if (["physio", "athlete", "fluid"].indexOf(p.id) > -1) {
        P(messages.opening + p.name + messages.caseStudy);
        setTimeout(function () {
          self.setState({ termOpen: false });
          self._openCase(p.id);
        }, 250);
      } else {
        P(p.name + " — " + p.desc);
        P(messages.moreProjects, "#8E8E9C");
        setTimeout(function () {
          var el = self._doc().getElementById("more-projects");
          if (el) {
            self.setState({ termOpen: false });
            if (self._lenis) self._lenis.scrollTo(el);
            else
              el.scrollIntoView({ behavior: self._reduce ? "auto" : "smooth" });
          }
        }, 400);
      }
    } else if (c0 === "skills" || c0 === "stack") {
      Object.keys(KB.skills).forEach(function (k) {
        P(k + ": " + KB.skills[k]);
      });
      P(messages.softSkills + KB.soft, "#B4B4C2");
    } else if (c0 === "experience") {
      P(messages.currentJob);
      P(messages.freelance);
      P(messages.education, "#8E8E9C");
    } else if (c0 === "resume") {
      P(messages.resumeOpening);
      try {
        this._doc().querySelector("header a[download]").click();
      } catch (x) {}
    } else if (c0 === "contact") {
      P(messages.email + KB.email);
      P(messages.phone + KB.phone);
      P(messages.copyTip, "#8E8E9C");
    } else if (c0 === "email") {
      this._copy(KB.email, messages.copiedEmail);
      P(KB.email + messages.copied);
    } else if (c0 === "ask")
      P(arg ? answerQ(arg) : messages.askUsage, arg ? "#ECECF1" : "#8E8E9C");
    else if (c0 === "perf") {
      var q = this._quality || {};
      P(
        messages.renderTier +
          (q.name || "unknown") +
          messages.pixelRatio +
          (q.dpr || 1).toFixed(2) +
          " · " +
          (q.fps ? Math.round(q.fps) + " fps" : messages.measuring),
      );
    } else if (c0 === "sound") {
      this._toggleSound && this._toggleSound();
      P(messages.sound + (!this._st().sound ? "on" : "off") + ".");
    } else if (c0 === "history") {
      (this._hist || []).slice(-15).forEach(function (h, i) {
        P(i + 1 + messages.historySpace + h, "#B4B4C2");
      });
    } else if (c0 === "clear") {
      this.setState({ termLines: [] });
      return;
    } else if (c0 === "exit") {
      this.setState({ termOpen: false });
      return;
    } else if (cmd.toLowerCase() === "sudo hire shivam") {
      P(messages.sudoGranted, "#2EE6F6");
      P(messages.openingContact);
      setTimeout(function () {
        self.setState({ termOpen: false });
        var el = self._doc().getElementById("contact");
        if (el) {
          if (self._lenis) self._lenis.scrollTo(el);
          else
            el.scrollIntoView({ behavior: self._reduce ? "auto" : "smooth" });
        }
      }, 600);
    } else if (c0 === "sudo") P(messages.sudoDenied, "#ff9b9b");
    else if (c0 === "coffee") {
      [
        messages.steam1,
        messages.steam2,
        messages.cupTop,
        messages.cupBody,
        messages.cupBase,
        messages.cupBottom,
      ].forEach(function (l) {
        P(l, "#d7ad7c");
      });
      P(messages.brewing, "#8E8E9C");
    } else if (c0 === "hello" || c0 === "hi" || c0 === "hey")
      P(messages.hello.replace(" 👋", ""));
    else if (cmd === "rm -rf /") P(messages.refused, "#ff9b9b");
    else if (cmd === "42") P(messages.answer42, "#B4B4C2");
    else P(messages.missingCommand + c0 + messages.typeHelp, "#ff9b9b");
    this._termPrint(out);
    this._sfx && this._sfx("tick");
  }
  componentDidUpdate(prevProps, prev) {
    if (
      prev.menuOpen &&
      !this.state.menuOpen &&
      !this.state.aiOpen &&
      !this.state.termOpen
    )
      this.menuButton.current?.focus({ preventScroll: true });
  }
  componentDidMount() {
    var self = this;
    this._alive = true;
    this._cleanups = [];
    var mqr = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
    this._reduce = !!(mqr && mqr.matches);
    this._scrollMode = true;
    // loader: real readiness (3D compiled) + a short cinematic minimum; failsafe in CSS too
    this._ready = false;
    this._loadStart = performance.now();
    if (this._reduce) this.setState({ loading: false });
    else {
      var tickLoad = function () {
        if (!self._alive || self._st().loading === false) return;
        var el = performance.now() - self._loadStart;
        var base = Math.min(1, el / 1500);
        var pct = Math.round((self._ready ? base : Math.min(base, 0.9)) * 100);
        if (pct !== self._st().loadPct) self.setState({ loadPct: pct });
        if (pct >= 100 || el > 5000) {
          self._endLoader(false);
          return;
        }
        self._loadRaf = requestAnimationFrame(tickLoad);
      };
      this._loadRaf = requestAnimationFrame(tickLoad);
    }
    const onKey = (e) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      if (this.state.cs) this._closeCase();
      else if (this.state.menuOpen) this._h.closeMenu();
      else if (this.state.mapFull) this._h.toggleMap();
      else if (this.state.termOpen || this.state.aiOpen)
        this.setState({ termOpen: false, aiOpen: false });
    };
    const onBack = () => {
      if (this.state.cs && !history.state?.portfolioCase) this._closeCase();
    };
    window.addEventListener("popstate", onBack);
    this._cleanups.push(() => window.removeEventListener("popstate", onBack));
    document.addEventListener("keydown", onKey);
    this._cleanups.push(() => {
      document.removeEventListener("keydown", onKey);
      this._lockPage(false);
    });
  }
  _endLoader(skipped) {
    var self = this;
    if (this._loaderDone) return;
    this._loaderDone = true;
    cancelAnimationFrame(this._loadRaf);
    var d = this._doc();
    var L = d.querySelector("[data-loader]");
    var finish = function () {
      self.setState({ loading: false });
      if (self._heroIntro) self._heroIntro();
    };
    if (this._reduce || !L || !this._gsap) {
      finish();
      return;
    }
    this.setState({ loadPct: 100 });
    var gs = this._gsap;
    var tl = gs.timeline({ onComplete: finish });
    this._cleanups.push(() => tl.kill());
    tl.to(
      L.querySelectorAll("[data-ld-fade]"),
      {
        opacity: 0,
        y: -20,
        duration: skipped ? 0.2 : 0.45,
        stagger: 0.04,
        ease: "power2.in",
      },
      0,
    );
    tl.to(
      L,
      {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: skipped ? 0.45 : 0.9,
        ease: "expo.inOut",
      },
      skipped ? 0.1 : 0.3,
    );
    if (this._fxReveal) this._fxReveal(skipped ? 0.1 : 0.35);
  }

  componentWillUnmount() {
    this._alive = false;

    clearInterval(this._flowT);
    clearInterval(this._aiT);
    clearTimeout(this._toastT);
    cancelAnimationFrame(this._raf);
    cancelAnimationFrame(this._loadRaf);
    (this._cleanups || []).forEach(function (f) {
      try {
        f();
      } catch (e) {}
    });
  }

  _els() {
    var root = this._doc();
    var q = function (s) {
      return root.querySelector('canvas[data-scene="' + s + '"]');
    };
    return {
      doc: root,
      hero: this._el_hero || q("hero"),
      show: this._el_show || q("show"),
      eco: this._el_eco || q("eco"),
      fx: this._el_fx || q("fx"),
    };
  }
}

/* Chat sa sajta: lista razgovora i jedan razgovor. Čist JS uz Hermesov React, bez build koraka.
   Tekst posjetilaca se crta samo kao React tekst, nikad kao HTML. */
(function () {
  "use strict";
  var SDK = window.__HERMES_PLUGIN_SDK__;
  if (!SDK || !SDK.React || !window.__HERMES_PLUGINS__) return;
  var React = SDK.React;
  var h = React.createElement;
  var hooks = SDK.hooks || React;
  var API = "/api/plugins/webchat-inbox";
  var STATE = { ceka: "Čeka tebe", hermes: "Vodi Hermes", vladan: "Vodiš ti", zatvoren: "Zatvoren" };
  var WHO = { posjetilac: "Posjetilac", vladan: "Ti", hermes: "Hermes (AI)" };
  var SYSTEM = {
    hermes_preuzeo: "Hermes je preuzeo razgovor",
    vladan_ukljucio: "Uključio si se",
    hermes_nedostupan: "Hermes nije mogao da odgovori",
    mejl_sacuvan: "Posjetilac je ostavio mejl",
    razgovor_zavrsen: "Razgovor je završen",
  };

  function get(url) { return SDK.fetchJSON(url); }
  function post(url, body) {
    return SDK.fetchJSON(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  }
  function when(iso) {
    return new Date(iso).toLocaleString("sr-Latn-ME", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  function App() {
    var list = hooks.useState(null), rows = list[0], setRows = list[1];
    var sel = hooks.useState(null), id = sel[0], setId = sel[1];
    var det = hooks.useState(null), detail = det[0], setDetail = det[1];
    var txt = hooks.useState(""), text = txt[0], setText = txt[1];
    var err = hooks.useState(""), error = err[0], setError = err[1];
    var bsy = hooks.useState(false), busy = bsy[0], setBusy = bsy[1];

    function fail(e) { setError(String((e && e.message) || e)); }
    function loadList() {
      return get(API + "/conversations").then(function (d) { setRows(d.razgovori); setError(""); }).catch(fail);
    }
    function load() {
      loadList();
      if (id) get(API + "/conversation/" + id).then(setDetail).catch(fail);
    }
    hooks.useEffect(function () {
      load();
      var timer = setInterval(function () { if (!document.hidden) load(); }, 5000);
      return function () { clearInterval(timer); };
    }, [id]);

    function act(akcija, tekst) {
      if (busy || !id) return;
      if (akcija === "obrisi" && !window.confirm("Trajno obrisati ovaj razgovor?")) return;
      setBusy(true);
      post(API + "/action", { id: id, akcija: akcija, tekst: tekst || "" })
        .then(function () {
          if (akcija === "poruka") setText("");
          if (akcija === "obrisi") { setId(null); setDetail(null); return loadList(); }
          load();
        })
        .catch(fail)
        .then(function () { setBusy(false); });
    }

    function send() { if (text.trim()) act("poruka", text.trim()); }
    var open = detail && detail.razgovor && detail.razgovor.id === id ? detail : null;

    function row(r) {
      return h("button", { key: r.id, className: "wci-row" + (r.id === id ? " on" : ""), onClick: function () { setId(r.id); setDetail(null); setText(""); } },
        h("span", { className: "wci-top" },
          h("b", null, "#" + r.broj + (r.mejl ? " · " + r.mejl : "")),
          h("span", { className: "wci-tag" + (r.treba_vladana || r.stanje === "ceka" ? " hot" : "") }, r.treba_vladana ? "Treba te" : STATE[r.stanje])),
        h("span", { className: "wci-last" }, r.zadnja ? r.zadnja.tekst.slice(0, 90) : ""),
        h("span", { className: "wci-muted" }, when(r.posljednja_poruka)));
    }

    function button(label, akcija, extra) {
      return h("button", { disabled: busy, className: extra || "", onClick: function () { act(akcija); } }, label);
    }

    function message(m) {
      if (m.od === "sistem") return h("div", { key: m.id, className: "wci-sys" }, (SYSTEM[m.tekst] || m.tekst) + " · " + when(m.stigla));
      return h("div", { key: m.id, className: "wci-msg " + m.od },
        h("small", null, WHO[m.od] + " · " + when(m.stigla) + (m.predaja ? " · predaja tebi" : "")),
        h("div", null, m.tekst));
    }

    function conversation() {
      var r = open.razgovor;
      var info = "#" + r.broj + " · " + STATE[r.stanje] + " · " + r.jezik + " · stranica " + r.stranica + (r.mejl ? " · " + r.mejl : "");
      return h(React.Fragment, null,
        h("div", { className: "wci-head" },
          h("span", null, info),
          h("span", { className: "wci-actions" },
            button("Preuzmi", "preuzmi"), button("Vrati Hermesu", "hermes"), button("Zatvori", "zatvori"), button("Obriši", "obrisi", "danger"))),
        h("div", { className: "wci-msgs" }, open.poruke.map(message)),
        h("form", { className: "wci-form", onSubmit: function (e) { e.preventDefault(); send(); } },
          h("textarea", {
            value: text, maxLength: 2000, rows: 2, placeholder: "Tvoj odgovor posjetiocu…",
            onChange: function (e) { setText(e.target.value); },
            onKeyDown: function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } },
          }),
          h("button", { type: "submit", disabled: busy || !text.trim() }, "Pošalji")));
    }

    var right = !id ? h("p", { className: "wci-muted" }, "Izaberi razgovor.") : !open ? h("p", { className: "wci-muted" }, "Učitavam…") : conversation();

    return h("div", { className: "wci" },
      h("h2", null, "Chat sa sajta"),
      error ? h("p", { className: "wci-err" }, error) : null,
      h("div", { className: "wci-grid" },
        h("div", { className: "wci-list" },
          rows === null ? h("p", { className: "wci-muted" }, "Učitavam…") : null,
          rows && !rows.length ? h("p", { className: "wci-muted" }, "Još nema razgovora.") : null,
          (rows || []).map(row)),
        h("div", { className: "wci-chat" }, right)));
  }

  window.__HERMES_PLUGINS__.register("webchat-inbox", App);
})();

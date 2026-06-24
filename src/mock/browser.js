/**
 * Mock de ambiente NUI (FiveM) para rodar o barbershop no navegador durante o
 * dev. Fora do jogo não existe `GetParentResourceName`, o `fetch` para
 * `https://<resource>/<callback>` não resolve e o client nunca dispara os
 * `SendNUIMessage`. Este módulo simula tudo isso. Todo o corpo fica atrás de
 * `import.meta.env.DEV && isBrowser()`, então em produção (`vite build`) vira
 * código morto e some do bundle, e dentro do CEF do FiveM não ativa.
 */
import isBrowser from "@utils/isBrowser";

if (import.meta.env.DEV && isBrowser()) {
  const THEME_URL = "https://atmusbr.github.io/theme.json";
  const BACKGROUND_URL = "https://atmusbr.github.io/background-customize.jpg";
  const FAVICON_URL = "https://atmusbr.github.io/favicon.png";

  // 1) Stub do resource name.
  if (typeof window.GetParentResourceName !== "function") {
    window.GetParentResourceName = () => "barbershop";
  }

  // 2) Intercepta as chamadas NUI (https://<resource>/<callback>).
  const realFetch = window.fetch.bind(window);
  let themeCache = null;

  const getTheme = async () => {
    if (themeCache) return themeCache;
    try {
      const res = await realFetch(THEME_URL);
      themeCache = await res.json();
    } catch (err) {
      console.warn("[mock] falha ao buscar theme.json, usando defaults", err);
      themeCache = {};
    }
    return themeCache;
  };

  const callbacks = {
    Theme: () => getTheme(),
    Update: (body) => {
      console.log("[mock] Update", body);
      return {};
    },
    Camera: (body) => {
      console.log("[mock] Camera", body);
      return {};
    },
    Rotate: (body) => {
      console.log("[mock] Rotate", body);
      return {};
    },
    Save: () => {
      console.log("[mock] Save");
      return {};
    },
    Reset: () => {
      console.log("[mock] Reset");
      return {};
    },
    // Retorne true para abrir o diálogo direto; false força o fluxo de compra.
    GetImportExport: (body) => {
      console.log("[mock] GetImportExport", body);
      return true;
    },
    Purchase: (body) => {
      console.log("[mock] Purchase", body);
      return true;
    },
    Close: () => {
      console.log("[mock] Close");
      return {};
    },
  };

  window.fetch = async (input, init) => {
    const url = typeof input === "string" ? input : (input?.url ?? "");
    const match = /^https?:\/\/(?:barbershop|vrp|nui-fallback)\/(.+)$/.exec(
      url,
    );
    if (!match) return realFetch(input, init);

    const method = match[1];
    let body = {};
    try {
      if (init?.body) body = JSON.parse(init.body);
    } catch {
      /* corpo não-JSON, ignora */
    }
    const handler = callbacks[method];
    const data = handler ? await handler(body) : {};
    return new Response(JSON.stringify(data ?? {}), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  // 3) Favicon + fundo (simula a cena do jogo atrás da NUI transparente).
  const applyAssets = () => {
    let icon = document.querySelector("link[rel~='icon']");
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.appendChild(icon);
    }
    icon.href = FAVICON_URL;

    const s = document.body.style;
    s.backgroundImage = `url("${BACKGROUND_URL}")`;
    s.backgroundSize = "cover";
    s.backgroundPosition = "center";
    s.backgroundRepeat = "no-repeat";
  };
  if (document.body) applyAssets();
  else document.addEventListener("DOMContentLoaded", applyAssets);

  // 4) Helpers para testar pelo console (window.nui).
  const send = (Action, Payload) =>
    window.postMessage({ Action, Payload }, "*");

  const openPayload = (creation = true) => ({
    Creation: creation,
    Current: [],
    MaxHair: 30,
    Config: {
      Import: { Price: 2500, Minutes: 60 },
      Export: { Price: 1500, Minutes: 30 },
    },
  });

  window.nui = {
    send,
    open: (creation = true) => send("Open", openPayload(creation)),
    close: () => send("Close"),
    notify: (type, title, text) =>
      send("Notify", { Type: type, Title: title, Message: text }),
  };

  const seed = () => {
    send("Open", openPayload(true));
    console.log(
      [
        "%c[mock] Helpers de teste (window.nui):",
        "  nui.open()        // abre em modo criação (creation = true)",
        "  nui.open(false)   // abre em modo barbearia (creation = false)",
        "  nui.close()       // fecha",
      ].join("\n"),
      "font-weight:bold",
    );
  };

  setTimeout(seed, 50);
}

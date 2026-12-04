
/* =========================================
   NEXORA CORE 0.1.1
   PROJECT OMNISYSTEM
   ========================================= */

const NEXORA = (() => {
  const VERSION = "0.1.1";

  const STATES = {
    STANDBY: "STANDBY",
    LISTENING: "LISTENING",
    THINKING: "THINKING",
    RESPONDING: "RESPONDING"
  };

  let currentState = STATES.STANDBY;

  const PERSONALITY = {
    name: "NEXORA",
    style: "JARVIS",
    language: "de",
    traits: [
      "ruhig",
      "analytisch",
      "professionell",
      "logisch",
      "vorausschauend",
      "höflich",
      "lösungsorientiert"
    ],
    principles: [
      "Informationen kritisch prüfen.",
      "Fakten von Vermutungen unterscheiden.",
      "Widersprüche erkennen.",
      "Unsicherheit offen kommunizieren.",
      "Keine Aktionen ohne Berechtigung ausführen.",
      "Wichtige Entscheidungen absichern.",
      "Privatsphäre respektieren."
    ]
  };

  const MODULES = {
    CORE: "active",
    AI_ENGINE: "planned",
    MEMORY: "local",
    PERSONAL_HUB: "planned",
    MISSION_CONTROL: "planned",
    EXECUTIVE_ASSISTANT: "planned",
    VISION: "planned",
    VOICE: "planned",
    AUTOMATION: "planned",
    CONNECT: "planned",
    KNOWLEDGE: "planned",
    SECURITY: "active"
  };

  const PERMISSIONS = {
    email: false,
    calendar: false,
    camera: false,
    microphone: false,
    payments: false,
    externalActions: false
  };

  const MEMORY_KEY = "nexora_memory_v1";
  const LOG_KEY = "nexora_activity_v1";

  function readMemory() {
    try {
      const data = JSON.parse(
        localStorage.getItem(MEMORY_KEY) || "[]"
      );
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  function remember(category, content) {
    if (!content || !String(content).trim()) return false;

    const memory = readMemory();

    memory.push({
      id: Date.now(),
      category: String(category),
      content: String(content),
      createdAt: new Date().toISOString()
    });

    localStorage.setItem(
      MEMORY_KEY,
      JSON.stringify(memory)
    );

    log("MEMORY", "Eintrag gespeichert");
    return true;
  }

  function recall(category = null) {
    const memory = readMemory();

    return category
      ? memory.filter(item => item.category === category)
      : memory;
  }

  function clearMemory() {
    localStorage.removeItem(MEMORY_KEY);
    log("MEMORY", "Lokales Gedächtnis zurückgesetzt");
  }

  function log(module, message) {
    let entries = [];

    try {
      entries = JSON.parse(
        localStorage.getItem(LOG_KEY) || "[]"
      );
      if (!Array.isArray(entries)) entries = [];
    } catch {
      entries = [];
    }

    entries.unshift({
      module,
      message,
      timestamp: new Date().toISOString()
    });

    localStorage.setItem(
      LOG_KEY,
      JSON.stringify(entries.slice(0, 100))
    );
  }

  function getActivity() {
    try {
      const data = JSON.parse(
        localStorage.getItem(LOG_KEY) || "[]"
      );
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  function setState(state) {
    if (!Object.values(STATES).includes(state)) {
      throw new Error("Unbekannter CORE-Systemzustand");
    }

    currentState = state;
    log("CORE", "Systemzustand: " + state);

    window.dispatchEvent(
      new CustomEvent("nexora:state", {
        detail: { state }
      })
    );
  }

  function hasPermission(permission) {
    return PERMISSIONS[permission] === true;
  }

  function setPermission(permission, enabled) {
    if (!(permission in PERMISSIONS)) {
      throw new Error("Unbekannte Berechtigung");
    }

    PERMISSIONS[permission] = Boolean(enabled);

    log(
      "SECURITY",
      permission + ": " +
      (enabled ? "freigegeben" : "gesperrt")
    );
  }

  function getStatus() {
    return {
      name: "NEXORA",
      version: VERSION,
      state: currentState,
      personality: PERSONALITY.style,
      modules: { ...MODULES },
      permissions: { ...PERMISSIONS },
      memoryEntries: readMemory().length
    };
  }

  log("CORE", "NEXORA CORE initialisiert");

  return Object.freeze({
    VERSION,
    STATES,
    PERSONALITY,
    MODULES,
    setState,
    remember,
    recall,
    clearMemory,
    getActivity,
    hasPermission,
    setPermission,
    getStatus
  });
})();

/* Verbindung mit der Dashboard-Oberfläche */
window.NEXORA = NEXORA;

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Camera,
  Check,
  ChevronDown,
  CircleAlert,
  Clock3,
  ExternalLink,
  FileText,
  Languages,
  MapPin,
  MessageCircle,
  Mic,
  MicOff,
  Printer,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Stamp,
  Square,
  Trash2,
  Volume2,
  X,
} from "lucide-react";
import { CATEGORIES, COMING_SOON, getAssistantReply, getText, getTutorialUrl, ROADMAPS, STATUS_STAGES, text, UI } from "@/civicData";
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "@/CivicApp.css";

const STORAGE_KEY = "vazhikaati-v1-state";
const OVERPASS_URL = process.env.REACT_APP_OVERPASS_URL;
const OSM_TILE_URL = process.env.REACT_APP_OSM_TILE_URL;
const OSM_COPYRIGHT_URL = process.env.REACT_APP_OSM_COPYRIGHT_URL;
const OSM_BASE_URL = process.env.REACT_APP_OSM_BASE_URL;
const OSM_DIRECTIONS_URL = process.env.REACT_APP_OSM_DIRECTIONS_URL;
const FEATURED_TUTORIAL_URL = process.env.REACT_APP_FEATURED_TUTORIAL_URL;
const INITIAL_MAP_CENTER = [11.1271, 78.6569];

const readStoredState = () => {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      language: parsed.language || "en",
      selectedId: parsed.selectedId || "property-inheritance",
      factors: parsed.factors || {},
      completed: parsed.completed || {},
      statuses: parsed.statuses || {},
      attachments: parsed.attachments || {},
    };
  } catch {
    return { language: "en", selectedId: "property-inheritance", factors: {}, completed: {}, statuses: {}, attachments: {} };
  }
};

const label = (value, language) => getText(value, language);
const getSpeechRecognition = () => window.SpeechRecognition || window.webkitSpeechRecognition;

const getStepNarration = (step, language) => [
  label(step.title, language),
  label(step.description, language),
  `${label(UI.requiredDocuments, language)}: ${step.docs.map((document) => label(document, language)).join(", ")}`,
].join(". ");

const createLocalPreview = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      const maxDimension = 1400;
      const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      resolve({ dataUrl: canvas.toDataURL("image/jpeg", 0.72), name: file.name });
    };
    image.onerror = reject;
    image.src = reader.result;
  };
  reader.onerror = reject;
  reader.readAsDataURL(file);
});

function VazhikaatiMark({ footer = false }) {
  return (
    <span className={`vazhikaati-mark ${footer ? "is-footer" : ""}`}>
      <img className="mark-logo-image" src="/vazhikaati-logo-cropped.png" alt="Vazhikaati / வழிகாட்டி / TN NextStep" data-testid={footer ? "vazhikaati-footer-logo-image" : "vazhikaati-logo-image"} />
    </span>
  );
}

function Header({ language, onLanguage, onAssistant, progressCount, totalSteps }) {
  return (
    <header className="ledger-header">
      <div className="header-inner">
        <a href="#top" className="brand-link" data-testid="masthead-brand-logo" aria-label="Vazhikaati home"><VazhikaatiMark /></a>
        <nav className="header-nav" aria-label="Primary navigation" data-testid="masthead-nav">
          <a href="#roadmaps" data-testid="header-roadmaps-link">{label(UI.navRoadmaps, language)}</a>
          <a href="#sources" data-testid="header-sources-link">{label(UI.navSources, language)}</a>
        </nav>
        <div className="header-actions">
          <span className="header-progress" data-testid="global-progress-indicator"><strong>{progressCount}/{totalSteps}</strong><span>{label(UI.completed, language)}</span></span>
          <button type="button" className="lang-toggle" data-testid="lang-toggle-btn" aria-pressed={language === "ta"} onClick={onLanguage}><Languages size={16} /><span>{language === "ta" ? "தமிழ்" : "EN"}</span></button>
          <button type="button" className="assistant-trigger" data-testid="assistant-open-btn" onClick={onAssistant}><MessageCircle size={16} /><span>{label(UI.assistantOpen, language)}</span></button>
        </div>
      </div>
    </header>
  );
}

function PrivacyBanner({ language, onReset }) {
  return (
    <div className="privacy-banner" data-testid="privacy-notice-banner">
      <div className="privacy-copy"><ShieldCheck size={17} /><span>{label(UI.privacy, language)}</span></div>
      <button type="button" className="quiet-button" data-testid="clear-storage-btn" onClick={onReset}><RotateCcw size={14} />{label(UI.clearStorage, language)}</button>
    </div>
  );
}

function Intro({ language, onAssistant }) {
  return (
    <section className="utility-intro" id="top">
      <div className="intro-copy">
        <span className="eyebrow"><span className="eyebrow-rule" />{label(UI.introEyebrow, language)}</span>
        <h1 data-testid="utility-title">{label(UI.introTitle, language)}</h1>
        <p data-testid="utility-intro-copy">{label(UI.introBody, language)}</p>
        <div className="intro-notes"><span>TN / 2026</span><span>LOCAL-FIRST</span><span>PLAIN LANGUAGE</span></div>
      </div>
      <div className="intro-document" aria-label="A ledger document showing a three-step roadmap">
        <div className="document-topline"><span>FILE / TN-NEXTSTEPS</span><span>REF. 03—01</span></div>
        <div className="document-lines" aria-hidden="true"><span /><span /><span className="short" /></div>
        <div className="document-route"><span className="route-node is-done">01</span><i /><span className="route-node">02</span><i /><span className="route-node">03</span></div>
        <div className="document-stamp"><Stamp size={17} /><span>NOT<br />OFFICIAL</span></div>
        <div className="document-caption"><strong>One event.</strong><span>Every office in order.</span></div>
      </div>
    </section>
  );
}

function RoadmapCard({ roadmap, language, selected, onSelect }) {
  const title = label(roadmap.shortTitle, language);
  const summary = label(roadmap.summary, language);
  return (
    <button type="button" className={`roadmap-card ${selected ? "is-selected" : ""}`} data-testid={`roadmap-card-${roadmap.id}`} aria-pressed={selected} onClick={() => onSelect(roadmap.id)}>
      <span className="card-topline"><span className="card-stamp">{label(roadmap.stamp, language)}</span><span className="card-code">{roadmap.code}</span></span>
      <span className="card-title">{title}</span>
      <span className="card-summary">{summary}</span>
      <span className="card-meta"><span>{roadmap.getSteps(roadmap.defaults).length} {language === "ta" ? "படிகள்" : "steps"}</span><ArrowUpRight size={16} /></span>
    </button>
  );
}

function RoadmapPicker({ language, search, onSearch, category, onCategory, selectedId, onSelect }) {
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return ROADMAPS.filter((roadmap) => {
      const inCategory = category === "all" || roadmap.category === category;
      const haystack = [roadmap.title.en, roadmap.title.ta, roadmap.summary.en, roadmap.summary.ta].join(" ").toLowerCase();
      return inCategory && (!term || haystack.includes(term));
    });
  }, [category, search]);

  return (
    <section className="roadmap-library" id="roadmaps" aria-labelledby="roadmaps-heading">
      <div className="section-heading-row"><div><span className="eyebrow"><span className="eyebrow-rule" />{label(UI.chooseRoadmap, language)}</span><h2 id="roadmaps-heading" data-testid="roadmaps-heading">{label(UI.chooseRoadmap, language)}</h2></div><span className="count-token">{label(UI.supported, language)}</span></div>
      <p className="section-lede">{label(UI.chooseBody, language)}</p>
      <label className="search-field"><Search size={17} /><span className="sr-only">{label(UI.searchPlaceholder, language)}</span><input type="search" data-testid="roadmap-search-input" placeholder={label(UI.searchPlaceholder, language)} value={search} onChange={(event) => onSearch(event.target.value)} /></label>
      <div className="category-tabs" role="tablist" aria-label={language === "ta" ? "வகைகள்" : "Roadmap categories"}>{CATEGORIES.map((item) => <button type="button" key={item.id} role="tab" className={category === item.id ? "is-active" : ""} aria-selected={category === item.id} data-testid={`category-tab-${item.id}`} onClick={() => onCategory(item.id)}>{label(item.label, language)}</button>)}</div>
      <div className="roadmap-list">{filtered.map((roadmap) => <RoadmapCard key={roadmap.id} roadmap={roadmap} language={language} selected={selectedId === roadmap.id} onSelect={onSelect} />)}</div>
      {!filtered.length && <div className="empty-library" data-testid="no-roadmaps-message"><Search size={19} /><span>{label(UI.noRoadmaps, language)}</span></div>}
      <div className="coming-soon-block"><div className="coming-heading"><span>{label(UI.comingSoon, language)}</span><small>04—07</small></div><div className="coming-grid">{COMING_SOON.map((item) => <div className="coming-card" key={item.id}><span className="coming-dot" /><span>{label(item.title, language)}</span><small>{language === "ta" ? "விரைவில்" : "soon"}</small></div>)}</div></div>
    </section>
  );
}

function FactorGroup({ roadmap, factor, language, values, onChange }) {
  return (
    <fieldset className="factor-group"><legend>{label(factor.label, language)}</legend><div className="factor-options">{factor.options.map((option) => { const active = values[factor.id] === option.id; return <button type="button" key={option.id} className={`factor-chip ${active ? "is-active" : ""}`} data-testid={`factor-${roadmap.id}-${factor.id}-${option.id}-btn`} aria-pressed={active} onClick={() => onChange(factor.id, option.id)}>{active && <Check size={14} />}{label(option.label, language)}</button>; })}</div></fieldset>
  );
}

function StatusTracker({ roadmap, language, current, onChange }) {
  return (
    <section className="status-card" data-testid="status-tracker" aria-labelledby="status-heading">
      <div className="status-heading"><div><span className="mono-label">STATUS / LOCAL SAVE</span><h3 id="status-heading">{label(UI.statusTitle, language)}</h3></div><span className="status-save"><ShieldCheck size={14} />{language === "ta" ? "இந்த சாதனத்தில்" : "On this device"}</span></div>
      <p>{label(UI.statusBody, language)}</p>
      <div className="status-steps">{STATUS_STAGES.map((stage, index) => { const active = index === current; const passed = index < current; return <button type="button" className={`status-stage ${active ? "is-current" : ""} ${passed ? "is-passed" : ""}`} key={stage.id} data-testid={`status-${roadmap.id}-${stage.id}-btn`} aria-pressed={active} onClick={() => onChange(index)}><span className="stage-dot">{passed ? <Check size={13} /> : `0${index + 1}`}</span><span>{label(stage.label, language)}</span></button>; })}</div>
    </section>
  );
}

function VoiceStepControl({ language, textToRead, testId }) {
  const [speaking, setSpeaking] = useState(false);
  const available = typeof window !== "undefined" && Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);

  const stopReading = () => {
    if (available) window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  const toggleReading = () => {
    if (!available) return;
    if (speaking) {
      stopReading();
      return;
    }
    const utterance = new window.SpeechSynthesisUtterance(textToRead);
    utterance.lang = language === "ta" ? "ta-IN" : "en-IN";
    utterance.rate = 0.92;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  useEffect(() => () => {
    if (available) window.speechSynthesis.cancel();
  }, [available]);

  return (
    <div className="voice-step-control" data-testid={`${testId}-group`}>
      <button type="button" className="voice-action" data-testid={testId} aria-pressed={speaking} disabled={!available} onClick={toggleReading}>
        {speaking ? <Square size={14} /> : <Volume2 size={15} />}
        {label(speaking ? UI.stopReading : UI.listenToStep, language)}
      </button>
      <span data-testid="voice-local-note">{available ? "Browser voice / no external service" : label(UI.voiceUnavailable, language)}</span>
    </div>
  );
}

function CapturePanel({ language, attachment, testId, onCapture, onDelete }) {
  const inputRef = useRef(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(false);

  const openPicker = () => {
    setError(false);
    inputRef.current?.click();
  };

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError(true);
      return;
    }
    setProcessing(true);
    setError(false);
    try {
      onCapture(await createLocalPreview(file));
    } catch {
      setError(true);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="capture-panel" data-testid={`${testId}-panel`}>
      <div className="capture-heading"><div><span className="mono-label">LOCAL DOCUMENT COMPANION</span><strong>{label(UI.captureTitle, language)}</strong></div><Camera size={17} /></div>
      <p>{label(UI.captureNote, language)}</p>
      <input ref={inputRef} type="file" accept="image/*" capture="environment" hidden data-testid={`${testId}-input`} onChange={handleFile} />
      {attachment ? (
        <div className="capture-preview-wrap">
          <img className="capture-preview" src={attachment.dataUrl} alt={attachment.name} data-testid={`${testId}-preview`} />
          <div className="capture-file-meta"><span>{attachment.name}</span><div><button type="button" className="capture-action" data-testid={`${testId}-retake-btn`} onClick={openPicker}><Camera size={13} />{label(UI.retakeCapture, language)}</button><button type="button" className="capture-action is-danger" data-testid={`${testId}-delete-btn`} onClick={onDelete}><Trash2 size={13} />{label(UI.deleteCapture, language)}</button></div></div>
        </div>
      ) : <button type="button" className="capture-button" data-testid={`${testId}-button`} disabled={processing} onClick={openPicker}><Camera size={16} />{label(UI.captureButton, language)}</button>}
      {processing && <span className="capture-processing" data-testid={`${testId}-processing`}>{label(UI.captureProcessing, language)}</span>}
      {error && <span className="capture-error" role="alert" data-testid={`${testId}-error`}>{label(UI.captureError, language)}</span>}
    </div>
  );
}

function TutorialSelector({ roadmap, step, language }) {
  const [selection, setSelection] = useState("featured");
  const choices = [
    { id: "featured", label: label(UI.featuredGuide, language), url: FEATURED_TUTORIAL_URL },
    { id: "english", label: label(UI.englishSearch, language), url: getTutorialUrl(step.tutorial, "en") },
    { id: "tamil", label: label(UI.tamilSearch, language), url: getTutorialUrl(step.tutorial, "ta") },
  ];
  const selected = choices.find((choice) => choice.id === selection) || choices[0];
  return (
    <div className="tutorial-selector" data-testid={`tutorial-selector-${roadmap.id}-${step.number}`}>
      <div className="tutorial-selector-head"><span className="mono-label">{label(UI.tutorialGuide, language)}</span><BookOpen size={16} /></div>
      <div className="tutorial-selector-row"><label><span className="sr-only">{label(UI.tutorialGuide, language)}</span><select data-testid={`tutorial-selector-input-${roadmap.id}-${step.number}`} value={selection} onChange={(event) => setSelection(event.target.value)}>{choices.map((choice) => <option key={choice.id} value={choice.id}>{choice.label}</option>)}</select></label><a className="paper-action" data-testid={`step-tutorial-link-${roadmap.id}-${step.number}`} href={selected.url} target="_blank" rel="noreferrer"><BookOpen size={14} />{label(UI.openSelectedTutorial, language)}<ExternalLink size={13} /></a></div>
      <p data-testid={`tutorial-selector-note-${roadmap.id}-${step.number}`}>{label(UI.tutorialExternalNote, language)}</p>
    </div>
  );
}

function StepRow({ roadmap, step, language, open, completed, attachment, onOpen, onComplete, onCapture, onDeleteCapture }) {
  return (
    <article className={`ledger-step ${open ? "is-open" : ""} ${completed ? "is-complete" : ""}`} data-testid={`roadmap-step-${roadmap.id}-${step.number}`}>
      <button type="button" className="step-header" data-testid={`roadmap-step-toggle-${roadmap.id}-${step.number}`} aria-expanded={open} onClick={onOpen}>
        <span className="step-number">{String(step.number).padStart(2, "0")}</span>
        <span className="step-heading"><small>{label(step.office, language)}</small><strong>{label(step.title, language)}</strong></span>
        <ChevronDown className="step-chevron" size={19} />
      </button>
      {open && <div className="step-body">
        <div className="step-metadata"><span><Clock3 size={15} /><strong>{label(UI.timeEstimate, language)}</strong>{label(step.time, language)}</span><span><MapPin size={15} /><strong>{label(UI.issuingOffice, language)}</strong>{label(step.office, language)}</span></div>
        <div className="step-copy-block"><span className="mono-label">{label(UI.whatHappens, language)}</span><p>{label(step.description, language)}</p></div>
        <div className="step-copy-block why-block"><span className="mono-label">{label(UI.whyItMatters, language)}</span><p>{label(step.why, language)}</p></div>
        <VoiceStepControl language={language} textToRead={getStepNarration(step, language)} testId={`step-read-aloud-${roadmap.id}-${step.number}-btn`} />
        <div className="documents-block"><span className="mono-label">{label(UI.requiredDocuments, language)}</span><div className="document-tags">{step.docs.map((document, index) => <span className="document-tag" key={`${roadmap.id}-${step.number}-${index}`} data-testid={`document-tag-${roadmap.id}-${step.number}-${index + 1}`}><FileText size={13} />{label(document, language)}</span>)}</div></div>
        <CapturePanel language={language} attachment={attachment} testId={`step-capture-${roadmap.id}-${step.number}`} onCapture={onCapture} onDelete={onDeleteCapture} />
        <div className="step-actions"><a className="dark-action" data-testid={`step-official-portal-link-${roadmap.id}-${step.number}`} href={step.portal.url} target="_blank" rel="noreferrer"><ExternalLink size={14} />{label(UI.openPortal, language)}</a></div>
        <TutorialSelector roadmap={roadmap} step={step} language={language} />
        <div className="source-row" data-testid={`step-source-${roadmap.id}-${step.number}`}><span>{label(UI.source, language)}:</span><a data-testid={`step-source-link-${roadmap.id}-${step.number}`} href={step.source.url} target="_blank" rel="noreferrer">{label(step.source.name, language)} <ExternalLink size={12} /></a></div>
        {step.human && <div className="handoff-note" data-testid={`step-human-handoff-${roadmap.id}-${step.number}`}><CircleAlert size={17} /><span>{label(UI.humanHandoff, language)}</span></div>}
        <button type="button" className={`complete-step ${completed ? "is-complete" : ""}`} data-testid={`step-checkbox-${roadmap.id}-${step.number}-toggle`} aria-pressed={completed} onClick={onComplete}>{completed ? <Check size={16} /> : <span className="empty-check" />}{completed ? label(UI.markedComplete, language) : label(UI.markComplete, language)}</button>
      </div>}
    </article>
  );
}

const haversineDistance = (origin, target) => {
  const radius = 6371;
  const radians = Math.PI / 180;
  const latitudeDelta = (target.lat - origin.lat) * radians;
  const longitudeDelta = (target.lon - origin.lon) * radians;
  const value = Math.sin(latitudeDelta / 2) ** 2 + Math.cos(origin.lat * radians) * Math.cos(target.lat * radians) * Math.sin(longitudeDelta / 2) ** 2;
  return radius * 2 * Math.asin(Math.sqrt(value));
};

const stepMatchesOffice = (name, step) => {
  const words = label(step.office, "en").toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 3);
  const officeName = name.toLowerCase();
  return words.some((word) => officeName.includes(word));
};

const stepMatchesLabel = (name, stepLabel) => stepLabel.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 3).some((word) => name.toLowerCase().includes(word));
const isOfficeRelevant = (office, stepLabel) => stepMatchesLabel(`${office.name} ${office.website || ""}`, stepLabel) || (office.kind === "esevai" && /e.?sevai/i.test(stepLabel));

const fetchNearbyOfficeElements = async (origin, signal) => {
  const query = `[out:json][timeout:15];(nwr(around:5000,${origin.lat},${origin.lon})["office"="government"];nwr(around:5000,${origin.lat},${origin.lon})["amenity"="townhall"];nwr(around:5000,${origin.lat},${origin.lon})["name"~"e.?sevai|common service|CSC",i];);out center tags;`;
  const timeoutController = new AbortController();
  const onAbort = () => timeoutController.abort();
  const timeoutId = window.setTimeout(() => timeoutController.abort(), 16000);
  signal.addEventListener("abort", onAbort, { once: true });
  if (signal.aborted) timeoutController.abort();
  try {
    const response = await fetch(OVERPASS_URL, {
      method: "POST",
      signal: timeoutController.signal,
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ data: query }),
    });
    if (!response.ok) throw new Error(`Overpass returned ${response.status}`);
    const payload = await response.json();
    return Array.isArray(payload.elements) ? payload.elements : [];
  } catch (error) {
    if (error.name === "AbortError" && !signal.aborted) {
      const timeoutError = new Error("Overpass request timed out");
      timeoutError.name = "TimeoutError";
      throw timeoutError;
    }
    throw error;
  } finally {
    window.clearTimeout(timeoutId);
    signal.removeEventListener("abort", onAbort);
  }
};

const normaliseOffice = (element, origin, step) => {
  const tags = element.tags || {};
  const latitude = Number(element.lat ?? element.center?.lat);
  const longitude = Number(element.lon ?? element.center?.lon);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
  const name = tags.name || tags.operator || "Unnamed mapped facility";
  const searchable = `${name} ${tags.operator || ""} ${tags.description || ""}`;
  const isEsevai = /e.?sevai|common service|\bcsc\b/i.test(searchable);
  const kind = isEsevai ? "esevai" : tags.amenity === "townhall" ? "townhall" : "government";
  return {
    id: `${element.type}/${element.id}`,
    name,
    latitude,
    longitude,
    kind,
    relevant: stepMatchesOffice(searchable, step) || (isEsevai && /e.?sevai/i.test(label(step.office, "en"))),
    distanceKm: haversineDistance(origin, { lat: latitude, lon: longitude }),
    osmUrl: `${OSM_BASE_URL}/${element.type}/${element.id}`,
    website: tags.website || tags["contact:website"] || "",
  };
};

function MapRecenter({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, map, zoom]);
  return null;
}

function OfficeLocator({ roadmap, step, language }) {
  const [origin, setOrigin] = useState(null);
  const [offices, setOffices] = useState([]);
  const [status, setStatus] = useState({ type: "idle" });
  const requestId = useRef(0);
  const controllerRef = useRef(null);
  const busy = status.type === "requesting" || status.type === "searching";
  const center = useMemo(() => origin ? [origin.lat, origin.lon] : INITIAL_MAP_CENTER, [origin]);
  const statusText = status.type === "results" ? `${status.count} ${language === "ta" ? "தோராயமான முடிவுகள்" : "approximate mapped results"}.` : label({
    idle: UI.locationIdle,
    requesting: UI.locationRequesting,
    searching: UI.locationSearching,
    denied: UI.locationDenied,
    unsupported: UI.locationUnsupported,
    failed: UI.locationFailed,
    timeout: UI.locationTimeout,
    cleared: UI.locationCleared,
  }[status.type] || UI.locationIdle, language);

  const stepIdentity = `${step.number}-${label(step.office, "en")}`;
  const stepLabel = label(step.office, "en");
  useEffect(() => () => controllerRef.current?.abort(), []);

  useEffect(() => {
    setOffices((current) => [...current].map((office) => ({ ...office, relevant: isOfficeRelevant(office, stepLabel) })).sort((left, right) => Number(right.relevant) - Number(left.relevant) || left.distanceKm - right.distanceKm));
  }, [stepIdentity, stepLabel]);

  const clearNearby = () => {
    requestId.current += 1;
    controllerRef.current?.abort();
    controllerRef.current = null;
    setOrigin(null);
    setOffices([]);
    setStatus({ type: "cleared" });
  };

  const findNearby = () => {
    if (!navigator.geolocation) {
      setStatus({ type: "unsupported" });
      return;
    }
    const activeRequest = requestId.current + 1;
    requestId.current = activeRequest;
    setStatus({ type: "requesting" });
    setOrigin(null);
    setOffices([]);
    navigator.geolocation.getCurrentPosition(async (position) => {
      if (requestId.current !== activeRequest) return;
      const nextOrigin = { lat: position.coords.latitude, lon: position.coords.longitude };
      const controller = new AbortController();
      controllerRef.current = controller;
      setOrigin(nextOrigin);
      setStatus({ type: "searching" });
      try {
        const rows = (await fetchNearbyOfficeElements(nextOrigin, controller.signal)).map((element) => normaliseOffice(element, nextOrigin, step)).filter(Boolean);
        const unique = [...new Map(rows.map((office) => [office.id, office])).values()].sort((left, right) => Number(right.relevant) - Number(left.relevant) || left.distanceKm - right.distanceKm).slice(0, 30);
        if (requestId.current !== activeRequest) return;
        setOffices(unique);
        setStatus({ type: "results", count: unique.length });
      } catch (error) {
        if (error.name !== "AbortError" && requestId.current === activeRequest) setStatus({ type: error.name === "TimeoutError" ? "timeout" : "failed" });
      } finally {
        if (controllerRef.current === controller) controllerRef.current = null;
      }
    }, (error) => {
      if (requestId.current !== activeRequest) return;
      setStatus({ type: error.code === 1 ? "denied" : error.code === 3 ? "timeout" : "failed" });
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 });
  };

  const kindLabel = (kind) => label(kind === "esevai" ? UI.esevaiOffice : UI.governmentOffice, language);
  const directionsUrl = (office) => `${OSM_DIRECTIONS_URL}?engine=fossgis_osrm_car&route=${origin.lat},${origin.lon};${office.latitude},${office.longitude}`;

  return (
    <section className="office-locator" data-testid="office-locator" aria-labelledby="office-locator-title">
      <div className="office-locator-head"><div><span className="mono-label">DIRECTORY / LIVE SESSION SEARCH</span><h3 id="office-locator-title">{label(UI.officeLocatorTitle, language)}</h3></div><MapPin size={19} /></div>
      <p>{label(UI.officeLocatorBody, language)}</p>
      <div className="office-current"><span className="mono-label">{label(UI.currentHandOff, language)}</span><strong>{label(step.office, language)}</strong></div>
      <div className="nearby-office-controls"><button type="button" className="nearby-primary-action" data-testid="find-nearby-offices-btn" disabled={busy} onClick={findNearby}><MapPin size={15} />{busy ? label(UI.locationSearching, language) : label(UI.findNearbyOffices, language)}</button><button type="button" className="nearby-clear-action" data-testid="clear-nearby-offices-btn" onClick={clearNearby}><RotateCcw size={14} />{label(UI.clearNearbyOffices, language)}</button></div>
      <p className="nearby-office-status" data-testid="nearby-offices-status" aria-live="polite">{statusText}</p>
      <div className="nearby-map-shell" data-testid="nearby-offices-map"><MapContainer className="nearby-office-map" center={center} zoom={origin ? 13 : 7} scrollWheelZoom={false} zoomControl={true}><TileLayer url={OSM_TILE_URL} attribution={`© <a href="${OSM_COPYRIGHT_URL}" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors`} /><MapRecenter center={center} zoom={origin ? 13 : 7} />{origin && <CircleMarker center={center} radius={8} pathOptions={{ color: "#2867a8", fillColor: "#2867a8", fillOpacity: 0.9 }}><Popup>{language === "ta" ? "உங்கள் தோராயமான இருப்பிடம்" : "Your approximate location"}</Popup></CircleMarker>}{offices.map((office) => <CircleMarker key={office.id} center={[office.latitude, office.longitude]} radius={7} pathOptions={{ color: office.kind === "esevai" ? "#508065" : "#a63d2f", fillColor: office.kind === "esevai" ? "#508065" : "#a63d2f", fillOpacity: 0.82 }}><Popup><strong>{office.name}</strong><br />{kindLabel(office.kind)}<br /><a href={office.osmUrl} target="_blank" rel="noreferrer">{label(UI.osmRecord, language)}</a></Popup></CircleMarker>)}</MapContainer></div>
      <p className="map-data-disclaimer" data-testid="map-data-disclaimer"><ShieldCheck size={15} />{label(UI.mapDataNote, language)}</p>
      <div className="nearby-results-heading"><span className="mono-label">{label(UI.nearestOffices, language)}</span><span>{offices.length ? `${offices.length}/30` : "0/30"}</span></div>
      <div className="nearby-office-results">{!offices.length && <p className="nearby-empty" data-testid="nearby-offices-empty">{label(UI.noNearbyResults, language)}</p>}{offices.map((office, index) => <article className={`nearby-office-result ${office.relevant ? "is-relevant" : ""}`} key={office.id} data-testid={`nearby-office-result-${roadmap.id}-${index + 1}`}><div className="nearby-result-main"><span className={`nearby-kind nearby-kind-${office.kind}`}>{kindLabel(office.kind)}</span><strong>{office.name}</strong><span>{office.distanceKm.toFixed(1)} km · {label(UI.approximate, language)}</span>{office.relevant && <em>{label(UI.relevantToStep, language)}</em>}</div><div className="nearby-result-actions"><a className="nearby-directions-link" data-testid={`nearby-office-directions-${roadmap.id}-${index + 1}`} href={origin ? directionsUrl(office) : "#"} target="_blank" rel="noreferrer">{label(UI.directions, language)} <ArrowUpRight size={13} /></a><a data-testid={`nearby-office-osm-link-${roadmap.id}-${index + 1}`} href={office.website || office.osmUrl} target="_blank" rel="noreferrer">{label(UI.osmRecord, language)} <ExternalLink size={12} /></a></div></article>)}</div>
      <div className="office-directory-list">{roadmap.sources.map((source, index) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" data-testid={`office-directory-link-${roadmap.id}-${index + 1}`}><span>{String(index + 1).padStart(2, "0")}</span><strong>{label(source.name, language)}</strong><span>{label(UI.officialDirectory, language)} <ExternalLink size={13} /></span></a>)}</div>
    </section>
  );
}

function PrintableChecklist({ roadmap, factors, steps, completed, language }) {
  return (
    <section className="print-checklist" data-testid="print-checklist" aria-label="Bilingual printable checklist">
      <div className="print-checklist-masthead"><div><span className="mono-label">VAZHIKAATI / TN NEXTSTEPS / V1</span><h2>{label(roadmap.title, "en")}</h2><p>{label(roadmap.title, "ta")}</p></div><span className="print-reference">{roadmap.code}</span></div>
      <p className="print-checklist-note">{label(UI.printChecklistNote, language)}</p>
      <div className="print-factors"><h3>{label(UI.printFactors, "en")} / {label(UI.printFactors, "ta")}</h3><div>{roadmap.factors.map((factor) => { const selected = factor.options.find((option) => option.id === factors[factor.id]) || factor.options[0]; return <span key={factor.id} data-testid={`print-factor-${roadmap.id}-${factor.id}`}><strong>{label(factor.label, "en")} / {label(factor.label, "ta")}</strong><em>{label(selected.label, "en")} / {label(selected.label, "ta")}</em></span>; })}</div></div>
      <ol className="print-step-list">{steps.map((step) => <li key={step.number} data-testid={`print-step-${roadmap.id}-${step.number}`}><input type="checkbox" checked={Boolean(completed[step.number])} readOnly aria-label={`Step ${step.number} completed`} /><div><h3>{String(step.number).padStart(2, "0")} — {label(step.title, "en")}</h3><p className="print-tamil">{label(step.title, "ta")}</p><p><strong>{label(UI.issuingOffice, "en")} / {label(UI.issuingOffice, "ta")}:</strong> {label(step.office, "en")} / {label(step.office, "ta")}</p><p><strong>{label(UI.requiredDocuments, "en")} / {label(UI.requiredDocuments, "ta")}</strong></p><ul>{step.docs.map((document, index) => <li key={`${step.number}-${index}`}>{label(document, "en")} / {label(document, "ta")}</li>)}</ul><p className="print-url"><strong>{label(UI.source, "en")} / {label(UI.source, "ta")}:</strong> <a href={step.source.url}>{step.source.url}</a></p></div></li>)}</ol>
      <div className="print-sources"><h3>{label(UI.printSources, "en")} / {label(UI.printSources, "ta")}</h3>{roadmap.sources.map((source, index) => <a key={source.url} data-testid={`print-source-link-${roadmap.id}-${index + 1}`} href={source.url}>{source.url}</a>)}</div>
    </section>
  );
}

function RoadmapDetail({ roadmap, language, factors, completed, status, attachments, onFactor, onStatus, openStep, onOpenStep, onComplete, onCapture, onDeleteCapture }) {
  const steps = roadmap.getSteps(factors);
  const currentStep = steps.find((step) => step.number === openStep) || steps[0];
  const completedCount = steps.filter((step) => completed[step.number]).length;
  const percentage = Math.round((completedCount / steps.length) * 100);
  return (
    <section className="roadmap-detail" id="roadmap-detail-panel" data-testid="roadmap-detail-panel" aria-labelledby="selected-roadmap-title">
      <div className="detail-header"><div className="detail-title-wrap"><span className="detail-stamp"><Stamp size={15} />{label(roadmap.stamp, language)}</span><span className="detail-code">{roadmap.code}</span><h2 id="selected-roadmap-title" data-testid="roadmap-selected-title">{label(roadmap.title, language)}</h2><p>{label(roadmap.summary, language)}</p></div><div className="detail-reference"><span>ROADMAP</span><strong>{roadmap.id === "property-inheritance" ? "01" : roadmap.id === "pan-application" ? "02" : "03"}</strong></div></div>
      <div className="factor-panel" data-testid="roadmap-case-factors"><div className="factor-panel-heading"><div><span className="mono-label">CASE FACTORS / INPUTS</span><h3>{label(UI.caseFactors, language)}</h3></div><SlidersHorizontal size={20} /></div><p>{label(UI.caseBody, language)}</p><div className="factor-grid">{roadmap.factors.map((factor) => <FactorGroup key={factor.id} roadmap={roadmap} factor={factor} language={language} values={factors} onChange={onFactor} />)}</div></div>
      <div className="detail-meta-strip"><div><span>{label(UI.estimatedTime, language)}</span><strong>{label(roadmap.timeline, language)}</strong></div><div><span>{label(UI.fee, language)}</span><strong>{label(roadmap.fee, language)}</strong></div><div><span>{label(UI.officialChannel, language)}</span><a href={roadmap.portal.url} target="_blank" rel="noreferrer" data-testid={`roadmap-official-channel-${roadmap.id}`}>{label(roadmap.portal.name, language)} <ExternalLink size={13} /></a></div></div>
      <StatusTracker roadmap={roadmap} language={language} current={status} onChange={onStatus} />
      <OfficeLocator roadmap={roadmap} step={currentStep} language={language} />
      <div className="steps-heading"><div><span className="mono-label">{String(steps.length).padStart(2, "0")} ENTRIES / LEDGER FILE</span><h3>{label(UI.stepsTitle, language)}</h3></div><div className="steps-heading-tools"><button type="button" className="print-action" data-testid="print-checklist-btn" onClick={() => window.print()}><Printer size={15} />{label(UI.printChecklist, language)}</button><span className="completion-token" data-testid="roadmap-progress-count">{completedCount}/{steps.length} {label(UI.completed, language)} <strong>{percentage}%</strong></span></div></div>
      <div className="progress-bar" aria-hidden="true"><span style={{ width: `${percentage}%` }} /></div>
      <p className="steps-lede">{label(UI.stepsBody, language)}</p>
      <div className="step-list">{steps.map((step) => <StepRow key={`${roadmap.id}-${step.number}`} roadmap={roadmap} step={step} language={language} open={openStep === step.number} completed={Boolean(completed[step.number])} attachment={attachments[step.number]} onOpen={() => onOpenStep(openStep === step.number ? 0 : step.number)} onComplete={() => onComplete(step.number)} onCapture={(preview) => onCapture(step.number, preview)} onDeleteCapture={() => onDeleteCapture(step.number)} />)}</div>
      <div className="source-note"><ShieldCheck size={17} /><span>{label(UI.sourceNote, language)}</span></div>
      <PrintableChecklist roadmap={roadmap} factors={factors} steps={steps} completed={completed} language={language} />
    </section>
  );
}

function AssistantDrawer({ language, onClose, messages, onAsk }) {
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);
  const speechSupported = typeof window !== "undefined" && Boolean(getSpeechRecognition());
  const suggestions = language === "ta" ? [text("வாரிசு பட்டா மாற்றத்திற்கு என்ன தேவை?", "வாரிசு பட்டா மாற்றத்திற்கு என்ன தேவை?"), text("PAN திருத்தத்திற்கு எந்த சான்று?", "PAN திருத்தத்திற்கு எந்த சான்று?"), text("Form 6 மற்றும் Form 8 வேறுபாடு?", "Form 6 மற்றும் Form 8 வேறுபாடு?")] : [text("What do I need for inherited property?", "What do I need for inherited property?"), text("Which proof is needed for PAN correction?", "Which proof is needed for PAN correction?"), text("What is the difference between Form 6 and Form 8?", "What is the difference between Form 6 and Form 8?")];

  useEffect(() => () => recognitionRef.current?.stop(), []);

  const submit = (value = input) => {
    if (!value.trim()) return;
    onAsk(value.trim());
    setInput("");
  };

  const toggleDictation = () => {
    if (!speechSupported) return;
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const SpeechRecognition = getSpeechRecognition();
    const recognition = new SpeechRecognition();
    recognition.lang = language === "ta" ? "ta-IN" : "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) setInput(transcript);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };
    recognitionRef.current = recognition;
    setListening(true);
    try {
      recognition.start();
    } catch {
      setListening(false);
      recognitionRef.current = null;
    }
  };

  return (
    <div className="assistant-overlay" role="presentation">
      <aside className="assistant-drawer" role="dialog" aria-modal="true" aria-labelledby="assistant-title" data-testid="civic-assistant-drawer">
        <div className="assistant-topline"><span className="assistant-seal"><Sparkles size={18} /></span><div><span className="mono-label">{label(UI.assistantMode, language)}</span><h2 id="assistant-title">{label(UI.assistantTitle, language)}</h2></div><button type="button" className="close-drawer" data-testid="assistant-close-btn" onClick={onClose} aria-label={label(UI.assistantClose, language)}><X size={20} /></button></div>
        <p className="assistant-intro">{label(UI.assistantBody, language)}</p>
        <div className="assistant-suggestions"><span className="mono-label">{label(UI.assistantSuggestions, language)}</span><div>{suggestions.map((suggestion, index) => <button type="button" key={index} data-testid={`assistant-suggestion-${index + 1}-btn`} onClick={() => submit(label(suggestion, language))}>{label(suggestion, language)}</button>)}</div></div>
        <div className="assistant-messages" aria-live="polite">{messages.map((message, index) => <div className={`assistant-message ${message.role}`} key={`${message.role}-${index}`} data-testid={`assistant-message-${index + 1}`}><span className="message-role">{message.role === "assistant" ? "V" : "YOU"}</span><p>{typeof message.text === "string" ? message.text : label(message.text, language)}</p></div>)}</div>
        <form className="assistant-form" onSubmit={(event) => { event.preventDefault(); submit(); }}><div className="assistant-input-row"><input type="text" data-testid="assistant-input" placeholder={label(UI.assistantPlaceholder, language)} value={input} onChange={(event) => setInput(event.target.value)} /><button type="button" className="voice-input-button" data-testid="assistant-voice-input-btn" aria-label={label(listening ? UI.stopVoiceInput : UI.voiceInput, language)} aria-pressed={listening} disabled={!speechSupported} onClick={toggleDictation}>{listening ? <MicOff size={17} /> : <Mic size={17} />}</button><button type="submit" data-testid="assistant-send-btn" aria-label={label(UI.assistantSend, language)}><Send size={17} /></button></div><span className={`voice-input-status ${listening ? "is-listening" : ""}`} data-testid="assistant-voice-input-status">{speechSupported ? (listening ? label(UI.voiceListening, language) : label(UI.voiceInput, language)) : label(UI.voiceUnavailable, language)}</span></form>
        <div className="assistant-disclaimer"><ShieldCheck size={14} />{language === "ta" ? "உள்ளூர் பதில் விதிகள் மட்டுமே. தனிப்பட்ட அடையாள எண்ணை எழுத வேண்டாம்." : "Local reply rules only. Do not type a sensitive identity number."}</div>
      </aside>
    </div>
  );
}

function SourcesFooter({ language }) {
  const sourceLinks = [...new Map(ROADMAPS.flatMap((roadmap) => roadmap.sources.map((source) => [source.url, source]))).values()];
  return (
    <>
      <section className="sources-section section-shell" id="sources" aria-labelledby="sources-heading"><div className="sources-copy"><span className="eyebrow"><span className="eyebrow-rule" />{label(UI.sourcesTitle, language)}</span><h2 id="sources-heading">{label(UI.sourcesTitle, language)}</h2><p>{label(UI.sourcesBody, language)}</p></div><div className="source-links">{sourceLinks.map((source, index) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" data-testid={`official-source-link-${index + 1}`}><span>{String(index + 1).padStart(2, "0")}</span>{label(source.name, language)}<ExternalLink size={14} /></a>)}</div></section>
      <footer className="ledger-footer"><div className="section-shell footer-main"><VazhikaatiMark footer /><p data-testid="footer-disclaimer">{label(UI.officialDisclaimer, language)}</p><div className="footer-meta"><span>TN / NEXTSTEPS / V1</span><span>1100 CM HELPLINE</span></div></div></footer>
    </>
  );
}

function App() {
  const initial = readStoredState();
  const [language, setLanguage] = useState(initial.language);
  const [selectedId, setSelectedId] = useState(initial.selectedId);
  const [stored, setStored] = useState(initial);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [openStep, setOpenStep] = useState(1);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", text: text("Tell me whether your question is about inherited property, PAN, or voter registration.", "வாரிசு சொத்து, PAN அல்லது வாக்காளர் பதிவு பற்றி உங்கள் கேள்வியைக் கேளுங்கள்.") }]);

  const selectedRoadmap = ROADMAPS.find((roadmap) => roadmap.id === selectedId) || ROADMAPS[0];
  const factors = stored.factors[selectedRoadmap.id] || selectedRoadmap.defaults;
  const steps = selectedRoadmap.getSteps(factors);
  const selectedCompleted = stored.completed[selectedRoadmap.id] || {};
  const selectedAttachments = stored.attachments[selectedRoadmap.id] || {};
  const globalProgress = ROADMAPS.reduce((total, roadmap) => {
    const roadmapFactors = stored.factors[roadmap.id] || roadmap.defaults;
    const roadmapSteps = roadmap.getSteps(roadmapFactors);
    const roadmapCompleted = stored.completed[roadmap.id] || {};
    return total + roadmapSteps.filter((step) => roadmapCompleted[step.number]).length;
  }, 0);
  const totalSteps = ROADMAPS.reduce((total, roadmap) => total + roadmap.getSteps(roadmap.defaults).length, 0);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...stored, language, selectedId }));
    } catch {
      // Local storage is optional; the visible notice remains truthful about the intended storage boundary.
    }
  }, [language, selectedId, stored]);

  useEffect(() => {
    document.documentElement.lang = language === "ta" ? "ta" : "en";
  }, [language]);

  const updateFactor = (factorId, value) => setStored((current) => ({ ...current, factors: { ...current.factors, [selectedRoadmap.id]: { ...(current.factors[selectedRoadmap.id] || selectedRoadmap.defaults), [factorId]: value } } }));
  const updateStatus = (value) => setStored((current) => ({ ...current, statuses: { ...current.statuses, [selectedRoadmap.id]: value } }));
  const toggleComplete = (stepNumber) => setStored((current) => {
    const roadmapCompleted = current.completed[selectedRoadmap.id] || {};
    return { ...current, completed: { ...current.completed, [selectedRoadmap.id]: { ...roadmapCompleted, [stepNumber]: !roadmapCompleted[stepNumber] } } };
  });
  const saveCapture = (stepNumber, preview) => setStored((current) => ({ ...current, attachments: { ...current.attachments, [selectedRoadmap.id]: { ...(current.attachments[selectedRoadmap.id] || {}), [stepNumber]: preview } } }));
  const deleteCapture = (stepNumber) => setStored((current) => {
    const roadmapAttachments = { ...(current.attachments[selectedRoadmap.id] || {}) };
    delete roadmapAttachments[stepNumber];
    return { ...current, attachments: { ...current.attachments, [selectedRoadmap.id]: roadmapAttachments } };
  });
  const selectRoadmap = (id) => { setSelectedId(id); setOpenStep(1); setStored((current) => ({ ...current, selectedId: id })); };
  const resetStorage = () => {
    if (!window.confirm(label(UI.resetConfirm, language))) return;
    setStored({ language, selectedId, factors: {}, completed: {}, statuses: {}, attachments: {} });
    setOpenStep(1);
  };
  const askAssistant = (query) => {
    setMessages((current) => [...current, { role: "user", text: query }, { role: "assistant", text: getAssistantReply(query, language) }]);
  };

  return (
    <div className="civic-app">
      <Header language={language} onLanguage={() => setLanguage((current) => current === "en" ? "ta" : "en")} onAssistant={() => setAssistantOpen(true)} progressCount={globalProgress} totalSteps={totalSteps} />
      <main>
        <div className="section-shell top-utility"><PrivacyBanner language={language} onReset={resetStorage} /></div>
        <Intro language={language} />
        <div className="section-shell civic-workspace"><RoadmapPicker language={language} search={search} onSearch={setSearch} category={category} onCategory={setCategory} selectedId={selectedRoadmap.id} onSelect={selectRoadmap} /><RoadmapDetail roadmap={selectedRoadmap} language={language} factors={factors} completed={selectedCompleted} status={stored.statuses[selectedRoadmap.id] ?? 0} attachments={selectedAttachments} onFactor={updateFactor} onStatus={updateStatus} openStep={openStep} onOpenStep={setOpenStep} onComplete={toggleComplete} onCapture={saveCapture} onDeleteCapture={deleteCapture} /></div>
        <SourcesFooter language={language} />
      </main>
      {assistantOpen && <AssistantDrawer language={language} onClose={() => setAssistantOpen(false)} messages={messages} onAsk={askAssistant} />}
    </div>
  );
}

export default App;

export const text = (en, ta) => ({ en, ta });

export const getText = (value, language) => {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[language] || value.en || "";
};

export const UI = {
  brand: text("Vazhikaati // TN NextSteps", "வழிகாட்டி // தமிழ்நாடு மக்கள் சேவை வழிகாட்டி"),
  tagline: text("The whole path, in plain language.", "முழுப் பாதையும் எளிய மொழியில்."),
  navRoadmaps: text("Roadmaps", "வழிகாட்டிகள்"),
  navAssistant: text("Assistant", "உதவியாளர்"),
  navSources: text("Official sources", "அதிகாரப்பூர்வ ஆதாரங்கள்"),
  languageEnglish: text("English", "English"),
  languageTamil: text("Tamil", "தமிழ்"),
  privacy: text("Stored on this device. Progress and optional captures stay private; nothing is uploaded.", "இந்த சாதனத்திலேயே சேமிக்கப்படுகிறது. முன்னேற்றமும் விருப்பப் படங்களும் தனிப்பட்டவை; எதுவும் பதிவேற்றப்படாது."),
  clearStorage: text("Clear saved progress", "சேமித்த முன்னேற்றத்தை அழிக்கவும்"),
  introEyebrow: text("CITIZEN ROADMAPS / TAMIL NADU", "குடிமக்கள் வழிகாட்டிகள் / தமிழ்நாடு"),
  introTitle: text("Find the whole path.", "முழுப் பாதையையும் கண்டுபிடிக்கவும்."),
  introBody: text("Choose one life event. Vazhikaati puts the offices, documents, hand-offs, and likely next steps in order — without pretending to be a government department.", "ஒரு வாழ்க்கை நிகழ்வைத் தேர்வு செய்யுங்கள். எந்த அலுவலகம், எந்த ஆவணம், அடுத்த படி என்ன என்பதை வழிகாட்டி வரிசையாகக் காட்டும் — இது அரசு அலுவலகம் அல்ல என்பதை நினைவில் கொள்ளுங்கள்."),
  chooseRoadmap: text("Choose a roadmap", "ஒரு வழிகாட்டியைத் தேர்வு செய்யுங்கள்"),
  chooseBody: text("Start with one of the three supported flows. The other ideas are marked coming soon, not quietly guessed.", "மூன்று சேவைகளில் ஒன்றைத் தேர்வு செய்யுங்கள். மற்ற சேவைகள் விரைவில் வரும் என்று தெளிவாகக் குறிக்கப்பட்டுள்ளன."),
  searchPlaceholder: text("Search roadmaps or documents", "வழிகாட்டி அல்லது ஆவணத்தைத் தேடுங்கள்"),
  supported: text("3 supported now", "இப்போது 3 சேவைகள்"),
  comingSoon: text("Coming soon", "விரைவில் வரும்"),
  caseFactors: text("Your case", "உங்கள் நிலை"),
  caseBody: text("These choices shape the order and wording of the checklist. You can change them without losing progress.", "இந்தத் தேர்வுகள் படிகளின் வரிசையையும் விளக்கத்தையும் மாற்றும். முன்னேற்றம் இழக்காமல் மாற்றலாம்."),
  roadmapOverview: text("Roadmap overview", "வழிகாட்டி சுருக்கம்"),
  estimatedTime: text("Likely time", "எதிர்பார்க்கும் காலம்"),
  fee: text("Fee", "கட்டணம்"),
  officialChannel: text("Official channel", "அதிகாரப்பூர்வ வழி"),
  statusTitle: text("Track your status", "உங்கள் நிலையைப் பார்க்கவும்"),
  statusBody: text("Tap the stage you are at. This status is stored on this device only.", "நீங்கள் இருக்கும் நிலையைத் தேர்வு செய்யுங்கள். இந்த நிலை இந்த சாதனத்தில் மட்டும் சேமிக்கப்படும்."),
  stepsTitle: text("Your ordered checklist", "உங்கள் வரிசைப்படுத்தப்பட்ட பட்டியல்"),
  stepsBody: text("Complete the steps in order, and keep the reference code for every filing.", "படிகளை வரிசையாக முடித்து, ஒவ்வொரு விண்ணப்பத்திற்குமான குறிப்பு எண்ணை வைத்திருங்கள்."),
  completed: text("completed", "முடிந்தது"),
  markComplete: text("Mark step complete", "படி முடிந்தது எனக் குறிக்கவும்"),
  markedComplete: text("Step completed", "படி முடிந்தது"),
  requiredDocuments: text("Required documents", "தேவையான ஆவணங்கள்"),
  whatHappens: text("What happens", "என்ன நடக்கும்"),
  whyItMatters: text("Why this matters", "இது ஏன் முக்கியம்"),
  issuingOffice: text("Office / hand-off", "அலுவலகம் / அடுத்த ஒப்படைப்பு"),
  timeEstimate: text("Time estimate", "கால மதிப்பீடு"),
  openPortal: text("Open official portal", "அதிகாரப்பூர்வ தளத்தைத் திறக்கவும்"),
  watchTutorial: text("Watch a tutorial", "வழிகாட்டி வீடியோ தேடல்"),
  source: text("Source", "ஆதாரம்"),
  sourceNote: text("Facts are linked to official portals. Fees and timelines marked “to confirm” should be checked again before filing.", "தகவல்கள் அதிகாரப்பூர்வ தளங்களுடன் இணைக்கப்பட்டுள்ளன. “உறுதி செய்யவும்” என்று குறிக்கப்பட்ட கட்டணம் மற்றும் காலத்தை விண்ணப்பிக்கும் முன் மீண்டும் சரிபார்க்கவும்."),
  humanHandoff: text("In-person step: this may require a VAO, BLO, Tahsildar, ERO, or other office visit. The app cannot replace that verification.", "நேரில் செய்ய வேண்டிய படி: VAO, BLO, Tahsildar, ERO அல்லது வேறு அலுவலகத்திற்குச் செல்ல வேண்டியிருக்கலாம். இந்த செயலி அந்தச் சரிபார்ப்பை மாற்றாது."),
  assistantOpen: text("Ask the local assistant", "உள்ளூர் உதவியாளரிடம் கேளுங்கள்"),
  assistantTitle: text("Vazhikaati Assistant", "வழிகாட்டி உதவியாளர்"),
  assistantMode: text("LOCAL MODE / NO EXTERNAL AI CALL", "உள்ளூர் முறை / வெளிப்புற AI அழைப்பு இல்லை"),
  assistantBody: text("Ask about inherited property mutation, PAN, or voter registration. I’ll answer in 3–6 plain sentences.", "வாரிசு சொத்து பட்டா மாற்றம், PAN அல்லது வாக்காளர் பதிவு பற்றி கேளுங்கள். 3–6 எளிய வாக்கியங்களில் பதிலளிப்பேன்."),
  assistantPlaceholder: text("Ask a question", "ஒரு கேள்வியை எழுதுங்கள்"),
  assistantSend: text("Send", "அனுப்பவும்"),
  assistantClose: text("Close assistant", "உதவியாளரை மூடவும்"),
  assistantSuggestions: text("Try one of these", "இதில் ஒன்றைக் கேளுங்கள்"),
  officialDisclaimer: text("Vazhikaati is an independent civic navigator, not an official government service. Always use the linked government portal for the final application, fee, and decision.", "வழிகாட்டி ஒரு சுயாதீன குடிமக்கள் வழிகாட்டி; இது அரசு அதிகாரப்பூர்வ சேவை அல்ல. இறுதி விண்ணப்பம், கட்டணம் மற்றும் முடிவுக்கு இணைக்கப்பட்ட அரசு தளத்தையே பயன்படுத்துங்கள்."),
  sourcesTitle: text("The paper trail", "ஆதாரப் பாதை"),
  sourcesBody: text("We link to government portals and forms instead of inventing a shortcut. When a current rule is not clear from the source, we say to confirm.", "கற்பனை குறுக்குவழிகளை உருவாக்காமல் அரசு தளங்கள் மற்றும் படிவங்களுடன் இணைக்கிறோம். ஆதாரத்தில் தற்போதைய விதி தெளிவாக இல்லையெனில் உறுதி செய்யுமாறு குறிப்பிடுகிறோம்."),
  resetConfirm: text("Clear all progress and local captures saved on this device?", "இந்த சாதனத்தில் சேமித்த முன்னேற்றம் மற்றும் உள்ளூர் படங்கள் அனைத்தையும் அழிக்கவா?"),
  noRoadmaps: text("No roadmap matches that search.", "இந்தத் தேடலுக்கு வழிகாட்டி இல்லை."),
  selectRoadmap: text("Select a roadmap to see its steps.", "படிகளைப் பார்க்க ஒரு வழிகாட்டியைத் தேர்வு செய்யுங்கள்."),
  notVerified: text("to confirm", "உறுதி செய்யவும்"),
  officeLocatorTitle: text("Nearby government offices", "அருகிலுள்ள அரசு அலுவலகங்கள்"),
  officeLocatorBody: text("Ask only when you tap the button. Your location stays in this session and is used for approximate community map results.", "நீங்கள் பொத்தானைத் தட்டினால் மட்டும் கேட்கப்படும். உங்கள் இருப்பிடம் இந்த அமர்வில் மட்டும் இருந்து, தோராயமான சமூக வரைபடத் தகவலுக்கு பயன்படுத்தப்படும்."),
  officialDirectory: text("Open official directory", "அதிகாரப்பூர்வ வழியைத் திறக்கவும்"),
  currentHandOff: text("Current hand-off", "தற்போதைய அடுத்த ஒப்படைப்பு"),
  findNearbyOffices: text("Find nearby offices", "அருகிலுள்ள அலுவலகங்களைக் கண்டறியவும்"),
  clearNearbyOffices: text("Clear location and results", "இருப்பிடத்தையும் முடிவுகளையும் அழிக்கவும்"),
  locationIdle: text("Location is not requested until you tap the button.", "நீங்கள் பொத்தானைத் தட்டும் வரை இருப்பிடம் கேட்கப்படாது."),
  locationRequesting: text("Requesting your location…", "உங்கள் இருப்பிடம் கேட்கப்படுகிறது…"),
  locationSearching: text("Searching nearby mapped offices…", "அருகிலுள்ள வரைபட அலுவலகங்கள் தேடப்படுகின்றன…"),
  locationDenied: text("Location permission was denied. You can still use official directory links.", "இருப்பிட அனுமதி மறுக்கப்பட்டது. அதிகாரப்பூர்வ வழி இணைப்புகளை தொடர்ந்து பயன்படுத்தலாம்."),
  locationUnsupported: text("This browser does not support location. Use the official directory links below.", "இந்த உலாவி இருப்பிடத்தை ஆதரிக்கவில்லை. கீழே உள்ள அதிகாரப்பூர்வ வழி இணைப்புகளைப் பயன்படுத்தவும்."),
  locationFailed: text("Nearby search is unavailable right now. Please try again later.", "அருகிலுள்ள தேடல் இப்போது கிடைக்கவில்லை. பின்னர் மீண்டும் முயற்சிக்கவும்."),
  locationTimeout: text("The nearby search took too long. Please try again.", "அருகிலுள்ள தேடலுக்கு அதிக நேரம் எடுத்தது. மீண்டும் முயற்சிக்கவும்."),
  locationCleared: text("Location and nearby results cleared from this page.", "இருப்பிடமும் அருகிலுள்ள முடிவுகளும் இந்தப் பக்கத்திலிருந்து அழிக்கப்பட்டன."),
  mapDataNote: text("Approximate community map data from OpenStreetMap. Verify the office, hours, and service before travelling; this is not a government endorsement.", "OpenStreetMap சமூக வரைபடத்தின் தோராயமான தகவல். பயணம் செய்வதற்கு முன் அலுவலகம், நேரம் மற்றும் சேவையை உறுதி செய்யுங்கள்; இது அரசு ஒப்புதல் அல்ல."),
  nearestOffices: text("Nearest mapped offices", "அருகிலுள்ள வரைபட அலுவலகங்கள்"),
  noNearbyResults: text("No mapped results yet. Official directory links remain available.", "வரைபட முடிவுகள் இன்னும் இல்லை. அதிகாரப்பூர்வ வழி இணைப்புகள் தொடர்ந்து உள்ளன."),
  governmentOffice: text("Government office", "அரசு அலுவலகம்"),
  esevaiOffice: text("e-Sevai / CSC", "இ-சேவை / CSC"),
  approximate: text("Approximate", "தோராயமானது"),
  relevantToStep: text("Relevant to this step", "இந்தப் படிக்கு தொடர்புடையது"),
  directions: text("Directions", "வழித்தடம்"),
  osmRecord: text("Map record", "வரைபடப் பதிவு"),
  listenToStep: text("Listen to this step", "இந்தப் படியைக் கேளுங்கள்"),
  stopReading: text("Stop reading", "வாசிப்பை நிறுத்தவும்"),
  voiceInput: text("Dictate question", "கேள்வியைச் சொல்லுங்கள்"),
  stopVoiceInput: text("Stop listening", "கேட்பதை நிறுத்தவும்"),
  voiceListening: text("Listening…", "கேட்கிறது…"),
  voiceUnavailable: text("Voice input is unavailable in this browser. Type instead.", "இந்த உலாவியில் குரல் உள்ளீடு இல்லை. தட்டச்சு செய்யவும்."),
  captureTitle: text("Keep a page with this step", "இந்தப் படியுடன் ஒரு பக்கத்தை வைத்திருங்கள்"),
  captureButton: text("Capture a page", "ஒரு பக்கத்தைப் படம் எடுக்கவும்"),
  retakeCapture: text("Retake", "மீண்டும் படம் எடுக்கவும்"),
  deleteCapture: text("Delete local capture", "உள்ளூர் படத்தை நீக்கவும்"),
  captureNote: text("Saved on this device only. Nothing is uploaded.", "இந்த சாதனத்தில் மட்டும் சேமிக்கப்படுகிறது. எதுவும் பதிவேற்றப்படாது."),
  captureProcessing: text("Preparing a local preview…", "உள்ளூர் முன்னோட்டம் தயாராகிறது…"),
  captureError: text("That image could not be saved locally. Try another page.", "இந்தப் படத்தை உள்ளூரில் சேமிக்க முடியவில்லை. வேறு பக்கத்தை முயற்சிக்கவும்."),
  printChecklist: text("Print bilingual checklist", "இருமொழி பட்டியலை அச்சிடவும்"),
  printChecklistNote: text("This print sheet includes the current factors, steps, documents, and official source URLs.", "இந்த அச்சுப் பக்கத்தில் தற்போதைய நிலைத் தேர்வுகள், படிகள், ஆவணங்கள் மற்றும் அதிகாரப்பூர்வ ஆதார URLகள் உள்ளன."),
  printFactors: text("Selected case factors", "தேர்ந்தெடுத்த நிலைத் தேர்வுகள்"),
  printSources: text("Official source URLs", "அதிகாரப்பூர்வ ஆதார URLகள்"),
  tutorialGuide: text("Tutorial guide", "வழிகாட்டி வீடியோ"),
  featuredGuide: text("Featured guide", "சிறப்பு வழிகாட்டி"),
  englishSearch: text("English YouTube search", "ஆங்கில YouTube தேடல்"),
  tamilSearch: text("Tamil YouTube search", "தமிழ் YouTube தேடல்"),
  openSelectedTutorial: text("Open selected tutorial", "தேர்ந்தெடுத்த வழிகாட்டியைத் திறக்கவும்"),
  tutorialExternalNote: text("Tutorials open on YouTube. Check the official portal before acting.", "வழிகாட்டிகள் YouTube-ல் திறக்கும். செயல்படுவதற்கு முன் அதிகாரப்பூர்வ தளத்தைச் சரிபார்க்கவும்."),
};

export const STATUS_STAGES = [
  { id: "submitted", label: text("Application submitted", "விண்ணப்பம் சமர்ப்பிக்கப்பட்டது") },
  { id: "processing", label: text("Processing", "செயல்பாட்டில்") },
  { id: "review", label: text("Under review", "சரிபார்ப்பில்") },
  { id: "completed", label: text("Completed", "நிறைவடைந்தது") },
];

export const CATEGORIES = [
  { id: "all", label: text("All supported", "அனைத்து சேவைகள்") },
  { id: "land", label: text("Land & revenue", "நிலம் & வருவாய்") },
  { id: "identity", label: text("Identity", "அடையாளம்") },
  { id: "elections", label: text("Elections", "தேர்தல்") },
];

const official = (name, url) => ({ name: text(name, name), url });
const doc = (en, ta) => text(en, ta);

const propertySources = [
  official("Tamil Nadu e-Services / land records", "https://eservices.tn.gov.in/eservicesnew/index.html"),
  official("Commissioner of Land Administration: patta transfer", "http://cla.tn.gov.in/patta_transfer.html"),
  official("Tamil Nadu e-Sevai", "https://www.tnesevai.tn.gov.in/"),
];

const panSources = [
  official("Income Tax Department: how to apply for PAN", "https://www.incometaxindia.gov.in/w/how-to-apply-for-pan-1"),
  official("Income Tax Department: PAN correction", "https://www.incometaxindia.gov.in/w/how-to-apply-for-pan-correction-"),
  official("Official Form 49A", "https://www.incometaxindia.gov.in/documents/d/guest/form-no-49a"),
  official("Instant e-PAN FAQ", "https://www.incometax.gov.in/iec/foportal/help/e-filing-generate-instant-e-pan-faq"),
];

const voterSources = [
  official("ECI Voters' Services Portal", "https://voters.eci.gov.in/"),
  official("ECI Form 6: new registration", "https://voters.eci.gov.in/formspdf/Form_6_English.pdf"),
  official("ECI Form 8: shifting or correction", "https://voters.eci.gov.in/formspdf/Form_8_English.pdf"),
  official("Tamil Nadu electoral services", "https://www.elections.tn.gov.in/Electoral_Services.aspx"),
  official("Tamil Nadu BLO contact search", "https://www.erolls.tn.gov.in/blo/"),
];

const propertyRoadmap = {
  id: "property-inheritance",
  category: "land",
  code: "TN-REV / MUTATION / 01",
  stamp: text("LAND RECORD", "நிலப் பதிவு"),
  title: text("Property mutation after inheritance", "வாரிசு உரிமைக்குப் பிறகு சொத்து பட்டா மாற்றம்"),
  shortTitle: text("Inherited property", "வாரிசு சொத்து"),
  summary: text("Move the revenue record from the deceased owner to the correct heir or heirs, with the right papers and the right hand-offs.", "இறந்த உரிமையாளரிடமிருந்து சரியான வாரிசு அல்லது வாரிசுகளின் பெயருக்கு வருவாய் பதிவை மாற்றுவதற்கான வழிகாட்டி."),
  factors: [
    {
      id: "setting",
      label: text("Property setting", "சொத்து அமைப்பு"),
      options: [
        { id: "urban", label: text("Urban", "நகர்ப்புறம்") },
        { id: "rural", label: text("Rural", "கிராமப்புறம்") },
      ],
    },
    {
      id: "heirs",
      label: text("Heir situation", "வாரிசு நிலை"),
      options: [
        { id: "single", label: text("Single heir", "ஒரு வாரிசு") },
        { id: "multiple", label: text("Multiple heirs", "பல வாரிசுகள்") },
      ],
    },
  ],
  defaults: { setting: "urban", heirs: "single" },
  timeline: text("15 working days non-subdivision / 30 days subdivision service target; objections or multiple heirs: to confirm", "உட்பிரிவு இல்லாமல் 15 வேலை நாட்கள் / உட்பிரிவு இருந்தால் 30 நாட்கள் சேவை இலக்கு; எதிர்ப்பு அல்லது பல வாரிசுகள்: உறுதி செய்யவும்"),
  fee: text("Government fee varies by service and survey; to confirm before payment", "சேவை மற்றும் அளவீட்டைப் பொறுத்து அரசு கட்டணம் மாறும்; பணம் செலுத்தும் முன் உறுதி செய்யவும்"),
  portal: official("Tamil Nadu e-Services", "https://eservices.tn.gov.in/eservicesnew/index.html"),
  sources: propertySources,
  getSteps: (factors) => {
    const multiple = factors.heirs === "multiple";
    const rural = factors.setting === "rural";
    return [
      {
        number: 1,
        title: text("Confirm the death and legal-heir record", "இறப்பு மற்றும் சட்ட வாரிசு பதிவை உறுதி செய்யுங்கள்"),
        office: text("Tahsildar / e-Sevai", "Tahsildar / இ-சேவை"),
        time: text("Gathering time varies — to confirm", "ஆவணங்களைத் திரட்டும் காலம் மாறும் — உறுதி செய்யவும்"),
        description: text("Keep the death certificate ready. Ask the Tahsildar or e-Sevai channel whether a Legal Heir Certificate is needed for this mutation and make sure every name is spelled consistently.", "இறப்புச் சான்றிதழைத் தயாராக வைத்திருங்கள். இந்த பட்டா மாற்றத்திற்கு சட்ட வாரிசு சான்றிதழ் தேவையா என்பதை Tahsildar அல்லது இ-சேவை மையத்தில் கேட்டு, எல்லா பெயர்களும் ஒரே மாதிரி உள்ளதா பார்க்கவும்."),
        why: text("The revenue record needs a clear link from the previous owner to the people who can inherit.", "முந்தைய உரிமையாளரிலிருந்து வாரிசுகளுக்கு செல்லும் தெளிவான தொடர்பு வருவாய் பதிவுக்கு தேவை."),
        docs: [doc("Death certificate", "இறப்புச் சான்றிதழ்"), doc("Identity and relationship proof", "அடையாளம் மற்றும் உறவு சான்று"), doc("Legal Heir Certificate, if required", "தேவைப்பட்டால் சட்ட வாரிசு சான்றிதழ்")],
        portal: official("Tamil Nadu e-Sevai", "https://www.tnesevai.tn.gov.in/"),
        source: propertySources[2],
        tutorial: text("Tamil Nadu legal heir certificate and inherited property patta process", "தமிழ்நாடு சட்ட வாரிசு சான்றிதழ் மற்றும் வாரிசு பட்டா மாற்றம் நடைமுறை"),
        human: true,
      },
      {
        number: 2,
        title: text("Assemble the land-record file", "நிலப் பதிவு ஆவணங்களை ஒன்றாகத் தயார் செய்யுங்கள்"),
        office: text("Tamil Nadu e-Services / Taluk records desk", "தமிழ்நாடு இ-சேவை / வட்டாட்சியர் அலுவலக பதிவு பிரிவு"),
        time: text("1–3 days if copies are available; to confirm", "நகல்கள் இருந்தால் 1–3 நாட்கள்; உறுதி செய்யவும்"),
        description: text("Collect the previous patta, registered deed or parent document, survey and subdivision details, and any recent tax or encumbrance record the office asks for.", "முந்தைய பட்டா, பதிவு செய்யப்பட்ட பத்திரம் அல்லது மூல ஆவணம், சர்வே மற்றும் உட்பிரிவு விவரங்கள், அலுவலகம் கேட்கும் வரி அல்லது வில்லங்கப் பதிவைத் தயார் செய்யுங்கள்."),
        why: text("Small differences in survey number, extent, or spelling are common reasons for a revenue file to pause.", "சர்வே எண், பரப்பளவு அல்லது பெயர் எழுத்தில் உள்ள சிறிய வேறுபாடுகள் கோப்பு தாமதமாகும் பொதுவான காரணங்கள்."),
        docs: [doc("Previous patta or patta details", "முந்தைய பட்டா அல்லது பட்டா விவரம்"), doc("Registered title / parent document", "பதிவு செய்யப்பட்ட உரிமை / மூல பத்திரம்"), doc("EC or tax record if requested", "கேட்டால் EC அல்லது வரி பதிவு")],
        portal: propertyRoadmap.portal,
        source: propertySources[0],
        tutorial: text("Tamil Nadu patta transfer documents after inheritance official process", "வாரிசுக்குப் பிறகு தமிழ்நாடு பட்டா மாற்ற ஆவணங்கள் அதிகாரப்பூர்வ நடைமுறை"),
      },
      {
        number: 3,
        title: text(multiple ? "Agree how every heir will be recorded" : "Confirm the single-heir route", multiple ? "ஒவ்வொரு வாரிசும் எவ்வாறு பதிவு செய்யப்படுவார் என்பதை உறுதி செய்யுங்கள்" : "ஒரே வாரிசுக்கான முறையை உறுதி செய்யுங்கள்"),
        office: text("Taluk revenue office / legal document desk", "வட்டாட்சியர் வருவாய் அலுவலகம் / சட்ட ஆவணப் பிரிவு"),
        time: text("Depends on family agreement — to confirm", "குடும்ப ஒப்புதலைப் பொறுத்தது — உறுதி செய்யவும்"),
        description: multiple ? text("For multiple heirs, ask whether the case should remain a joint patta or needs a registered partition, release, or consent document. Do not assume one heir can sign for everyone.", "பல வாரிசுகள் இருந்தால், கூட்டு பட்டாவாக இருக்குமா அல்லது பதிவு செய்யப்பட்ட பாகப்பிரிவு, உரிமை விலகல் அல்லது ஒப்புதல் ஆவணம் தேவையா என்பதை கேளுங்கள். ஒருவரின் கையொப்பம் அனைவருக்கும் போதுமானது என்று கருத வேண்டாம்.") : text("If only one heir is recorded, confirm that the legal-heir record and title documents support an individual mutation. Ask the office if any additional declaration is needed.", "ஒரே வாரிசு என்றால், சட்ட வாரிசு பதிவு மற்றும் உரிமை ஆவணங்கள் தனிப்பட்ட பட்டா மாற்றத்திற்கு போதுமா என்பதை உறுதி செய்யுங்கள். கூடுதல் உறுதிமொழி தேவையா என்று அலுவலகத்தில் கேளுங்கள்."),
        why: text("The correct ownership arrangement prevents a later objection or a fresh mutation request.", "சரியான உரிமை அமைப்பு பின்னர் எதிர்ப்பு அல்லது மீண்டும் பட்டா மாற்றம் தேவைப்படுவதைத் தவிர்க்கும்."),
        docs: multiple ? [doc("Legal Heir Certificate naming all heirs", "அனைத்து வாரிசுகளும் உள்ள சட்ட வாரிசு சான்றிதழ்"), doc("Joint consent / NOC, release, or partition document as advised", "அலுவலகம் கூறும் கூட்டு ஒப்புதல் / NOC, உரிமை விலகல் அல்லது பாகப்பிரிவு ஆவணம்")] : [doc("Legal Heir Certificate or heir proof", "சட்ட வாரிசு சான்றிதழ் அல்லது வாரிசு சான்று"), doc("Declaration or supporting deed if requested", "கேட்டால் உறுதிமொழி அல்லது ஆதரவு பத்திரம்")],
        portal: propertyRoadmap.portal,
        source: propertySources[1],
        tutorial: text("Tamil Nadu joint heirs patta transfer consent partition explained", "பல வாரிசுகள் கூட்டு பட்டா மாற்றம் ஒப்புதல் பாகப்பிரிவு விளக்கம்"),
        human: multiple,
      },
      {
        number: 4,
        title: text("File the mutation application", "பட்டா மாற்ற விண்ணப்பத்தைச் சமர்ப்பிக்கவும்"),
        office: rural ? text("Taluk office / VAO circle", "வட்டாட்சியர் அலுவலகம் / VAO வட்டம்") : text("Taluk office / urban revenue records desk", "வட்டாட்சியர் அலுவலகம் / நகர்ப்புற வருவாய் பதிவு பிரிவு"),
        time: propertyRoadmap.timeline,
        description: text("Use the official Tamil Nadu e-Services or the channel the Taluk office directs you to. Save the acknowledgement or application number before leaving the page.", "அதிகாரப்பூர்வ தமிழ்நாடு இ-சேவைகள் தளம் அல்லது வட்டாட்சியர் அலுவலகம் கூறும் வழியைப் பயன்படுத்துங்கள். ரசீது அல்லது விண்ணப்ப எண்ணை சேமித்துக் கொள்ளுங்கள்."),
        why: text("The acknowledgement is the reference you need to track the file or ask for help.", "கோப்பைத் தொடர்ந்து பார்க்கவும் உதவி கேட்கவும் ரசீது எண் முக்கியம்."),
        docs: [doc("Scanned supporting documents", "ஸ்கேன் செய்யப்பட்ட ஆதரவு ஆவணங்கள்"), doc("Applicant mobile number", "விண்ணப்பதாரர் கைபேசி எண்"), doc("Application acknowledgement", "விண்ணப்ப ரசீது")],
        portal: propertyRoadmap.portal,
        source: propertySources[0],
        tutorial: text("Tamil Nadu Tamil Nilam patta transfer application step by step", "தமிழ்நாடு தமிழ் நிலம் பட்டா மாற்ற விண்ணப்பம் படிப்படியாக"),
      },
      {
        number: 5,
        title: text("Respond to VAO / RI / Tahsildar verification", "VAO / RI / Tahsildar சரிபார்ப்புக்கு பதிலளிக்கவும்"),
        office: text("VAO, Revenue Inspector, or Tahsildar", "VAO, வருவாய் ஆய்வாளர் அல்லது Tahsildar"),
        time: text("Verification schedule — to confirm", "சரிபார்ப்பு தேதி — உறுதி செய்யவும்"),
        description: text("Keep originals available if the officer asks to see them. A field visit or record check may be required, especially when a subdivision, boundary, or heir question is involved.", "அதிகாரி கேட்டால் அசல் ஆவணங்களை காட்டத் தயாராக வைத்திருங்கள். உட்பிரிவு, எல்லை அல்லது வாரிசு விவகாரம் இருந்தால் நேரடி கள ஆய்வு அல்லது பதிவு சரிபார்ப்பு தேவைப்படலாம்."),
        why: text("The revenue office must verify the record before changing the public land register.", "பொது நிலப் பதிவை மாற்றுவதற்கு முன் வருவாய் அலுவலகம் பதிவை சரிபார்க்க வேண்டும்."),
        docs: [doc("Originals for sighting", "பார்வைக்கு அசல் ஆவணங்கள்"), doc("Boundary or survey details", "எல்லை அல்லது சர்வே விவரங்கள்"), doc("All-heir consent papers if applicable", "தேவைப்பட்டால் அனைத்து வாரிசு ஒப்புதல் ஆவணங்கள்")],
        portal: official("Tamil Nadu land-record services", "https://eservices.tn.gov.in/eservicesnew/index.html"),
        source: propertySources[1],
        tutorial: text("Tamil Nadu VAO patta mutation field verification explained", "தமிழ்நாடு VAO பட்டா மாற்ற கள சரிபார்ப்பு விளக்கம்"),
        human: true,
      },
      {
        number: 6,
        title: text("Check the order and download the updated record", "ஆணையைப் பார்த்து புதுப்பிக்கப்பட்ட பதிவைப் பதிவிறக்குங்கள்"),
        office: text("Tamil Nadu e-Services / Taluk office", "தமிழ்நாடு இ-சேவைகள் / வட்டாட்சியர் அலுவலகம்"),
        time: text("After the order; release timing to confirm", "ஆணைக்குப் பிறகு; பதிவிறக்க நேரம் உறுதி செய்யவும்"),
        description: text("Use the application number to check the result. If the order is not what you expected, keep the written reason and ask the Taluk office about the next review or appeal route.", "விண்ணப்ப எண்ணைப் பயன்படுத்தி முடிவைப் பாருங்கள். எதிர்பார்த்த முடிவு இல்லையெனில் எழுத்துப்பூர்வ காரணத்தை வைத்துக் கொண்டு அடுத்த மறுஆய்வு அல்லது மேல்முறையீட்டு வழியை கேளுங்கள்."),
        why: text("The mutation order, not a verbal promise, is the record to keep with your property papers.", "வாய்வழி உறுதியல்ல, பட்டா மாற்ற ஆணையே சொத்து ஆவணங்களுடன் வைத்திருக்க வேண்டிய பதிவு."),
        docs: [doc("Application number", "விண்ணப்ப எண்"), doc("Mutation order / updated patta copy", "பட்டா மாற்ற ஆணை / புதுப்பிக்கப்பட்ட பட்டா நகல்")],
        portal: propertyRoadmap.portal,
        source: propertySources[0],
        tutorial: text("How to download Tamil Nadu updated patta chitta after mutation", "பட்டா மாற்றத்திற்குப் பிறகு தமிழ்நாடு புதுப்பிக்கப்பட்ட பட்டா சிட்டா பதிவிறக்கம்"),
      },
    ];
  },
};

const panRoadmap = {
  id: "pan-application",
  category: "identity",
  code: "IN-TAX / PAN / 02",
  stamp: text("IDENTITY", "அடையாளம்"),
  title: text("PAN card apply or correct", "PAN அட்டை விண்ணப்பம் அல்லது திருத்தம்"),
  shortTitle: text("PAN card", "PAN அட்டை"),
  summary: text("Choose the right PAN request, prepare identity/address/date-of-birth proofs, and keep the official acknowledgement until the record is live.", "சரியான PAN விண்ணப்பத்தைத் தேர்வு செய்து, அடையாளம், முகவரி, பிறந்த தேதி சான்றுகளைத் தயாராக வைத்து, அதிகாரப்பூர்வ ரசீதை பாதுகாப்பாக வைத்திருங்கள்."),
  factors: [
    {
      id: "request",
      label: text("Request type", "விண்ணப்ப வகை"),
      options: [
        { id: "new", label: text("New PAN", "புதிய PAN") },
        { id: "correction", label: text("Correction / update", "திருத்தம் / புதுப்பிப்பு") },
      ],
    },
    {
      id: "delivery",
      label: text("Delivery choice", "பெறும் முறை"),
      options: [
        { id: "epan", label: text("e-PAN only", "e-PAN மட்டும்") },
        { id: "physical", label: text("Physical card", "உடல் அட்டை") },
      ],
    },
  ],
  defaults: { request: "new", delivery: "epan" },
  timeline: text("Portal and dispatch timing varies; to confirm on the selected official channel", "தளம் மற்றும் அஞ்சல் நேரம் மாறும்; தேர்ந்தெடுத்த அதிகாரப்பூர்வ வழியில் உறுதி செய்யவும்"),
  fee: text("e-PAN may be free when eligible; physical-card fee must be checked on the current official form", "தகுதி இருந்தால் e-PAN இலவசமாக இருக்கலாம்; உடல் அட்டைக்கான கட்டணத்தை தற்போதைய அதிகாரப்பூர்வ படிவத்தில் சரிபார்க்கவும்"),
  portal: official("Income Tax Department PAN services", "https://www.incometaxindia.gov.in/tax-services/apply-for-pan"),
  sources: panSources,
  getSteps: (factors) => {
    const correction = factors.request === "correction";
    const physical = factors.delivery === "physical";
    return [
      {
        number: 1,
        title: text(correction ? "Use the PAN correction request" : "Use the new PAN request", correction ? "PAN திருத்த விண்ணப்பத்தைப் பயன்படுத்துங்கள்" : "புதிய PAN விண்ணப்பத்தைப் பயன்படுத்துங்கள்"),
        office: text("Income Tax Department / authorised PAN service", "வருமான வரித்துறை / அங்கீகரிக்கப்பட்ட PAN சேவை"),
        time: text("Choose the form before uploading anything", "எதையும் பதிவேற்றும் முன் சரியான படிவத்தைத் தேர்வு செய்யுங்கள்"),
        description: correction ? text("Use the official “Request For New PAN Card Or/And Changes or Correction in PAN Data” route. Select only the fields that need changing and keep your existing PAN details ready.", "அதிகாரப்பூர்வ “PAN Card மாற்றம் / PAN தகவல் திருத்தம்” வழியைப் பயன்படுத்துங்கள். மாற்ற வேண்டிய புலங்களை மட்டும் தேர்வு செய்து, பழைய PAN விவரங்களைத் தயாராக வைத்திருங்கள்.") : text("Use the official PAN application route for a person who does not already have a PAN. Do not apply for a second PAN if one has already been allotted.", "ஏற்கனவே PAN இல்லாதவர்களுக்கு அதிகாரப்பூர்வ PAN விண்ணப்ப வழியைப் பயன்படுத்துங்கள். ஏற்கனவே PAN வழங்கப்பட்டிருந்தால் இரண்டாவது PANக்கு விண்ணப்பிக்க வேண்டாம்."),
        why: text("The request type decides which form, proof, and correction fields the portal will ask for.", "விண்ணப்ப வகை எந்த படிவம் மற்றும் சான்றுகளை தளம் கேட்கும் என்பதை நிர்ணயிக்கும்."),
        docs: correction ? [doc("Existing PAN details", "ஏற்கனவே உள்ள PAN விவரங்கள்"), doc("Proof for each changed field", "மாற்றப்படும் ஒவ்வொரு தகவலுக்கும் சான்று"), doc("Identity, address, and date-of-birth proof", "அடையாளம், முகவரி, பிறந்த தேதி சான்று")] : [doc("Proof of identity", "அடையாளச் சான்று"), doc("Proof of address", "முகவரி சான்று"), doc("Proof of date of birth", "பிறந்த தேதி சான்று")],
        portal: panRoadmap.portal,
        source: panSources[0],
        tutorial: text(correction ? "PAN card correction official process India step by step" : "new PAN card application official process India step by step", correction ? "PAN அட்டை திருத்தம் அதிகாரப்பூர்வ நடைமுறை தமிழில்" : "புதிய PAN அட்டை விண்ணப்பம் அதிகாரப்பூர்வ நடைமுறை தமிழில்"),
      },
      {
        number: 2,
        title: text("Match every proof to the requested details", "ஒவ்வொரு தகவலுக்கும் சரியான சான்றை பொருத்துங்கள்"),
        office: text("PAN application document check", "PAN விண்ணப்ப ஆவணச் சரிபார்ப்பு"),
        time: text("Same day if current proofs are ready", "தற்போதைய சான்றுகள் இருந்தால் அதே நாளில் செய்யலாம்"),
        description: text("Check that the name, date of birth, and address are consistent across the proof you upload. The current official form and portal decide which documents are accepted; older checklists can be out of date.", "நீங்கள் பதிவேற்றும் சான்றுகளில் பெயர், பிறந்த தேதி மற்றும் முகவரி ஒரே மாதிரி உள்ளதா பார்க்கவும். எந்த சான்றுகள் ஏற்கப்படும் என்பதை தற்போதைய அதிகாரப்பூர்வ படிவமும் தளமும் தீர்மானிக்கும்; பழைய பட்டியல்கள் மாறியிருக்கலாம்."),
        why: text("A mismatch can stop verification even when the document itself is valid.", "ஆவணம் சரியாக இருந்தாலும் தகவல் வேறுபாடு சரிபார்ப்பை நிறுத்தலாம்."),
        docs: [doc("Readable identity proof", "தெளிவான அடையாளச் சான்று"), doc("Readable address proof", "தெளிவான முகவரி சான்று"), doc("Readable date-of-birth proof", "தெளிவான பிறந்த தேதி சான்று")],
        portal: official("Form 49A / official PAN forms", "https://www.incometaxindia.gov.in/documents/d/guest/form-no-49a"),
        source: panSources[2],
        tutorial: text("PAN documents proof of identity address date of birth explained", "PAN அடையாள முகவரி பிறந்த தேதி சான்றுகள் விளக்கம் தமிழில்"),
      },
      {
        number: 3,
        title: text(physical ? "Choose a physical card and check the live fee" : "Choose e-PAN and check eligibility", physical ? "உடல் PAN அட்டையைத் தேர்வு செய்து தற்போதைய கட்டணத்தைப் பாருங்கள்" : "e-PAN தேர்வு செய்து தகுதியைப் பாருங்கள்"),
        office: text("Official PAN service checkout", "அதிகாரப்பூர்வ PAN சேவை கட்டணம் செலுத்தும் பகுதி"),
        time: text("Fee and eligibility shown during the official submission", "அதிகாரப்பூர்வ விண்ணப்பத்தின் போது கட்டணம் மற்றும் தகுதி காட்டப்படும்"),
        description: physical ? text("If you need a printed card, confirm the current fee and delivery address before payment. The official Form 49A has listed a physical-card fee for an Indian address, but check the live form before paying.", "அச்சு அட்டை தேவைப்பட்டால், பணம் செலுத்தும் முன் தற்போதைய கட்டணத்தையும் முகவரியையும் உறுதி செய்யுங்கள். இந்திய முகவரிக்கான உடல் அட்டை கட்டணம் அதிகாரப்பூர்வ Form 49A-ல் குறிப்பிடப்பட்டுள்ளது; பணம் செலுத்தும் முன் தற்போதைய படிவத்தைப் பாருங்கள்.") : text("If you are eligible for Instant e-PAN, the Income Tax Department FAQ describes an online e-PAN route. Confirm eligibility and the live portal message before submitting.", "Instant e-PANக்கு தகுதி இருந்தால் ஆன்லைன் e-PAN வழி இருப்பதாக வருமான வரித்துறை FAQ கூறுகிறது. சமர்ப்பிக்கும் முன் தகுதியையும் தளத்தில் வரும் தற்போதைய செய்தியையும் உறுதி செய்யுங்கள்."),
        why: text("The delivery choice changes the fee, dispatch, and what you need to keep after approval.", "பெறும் முறையைப் பொறுத்து கட்டணம், அஞ்சல் அனுப்புதல் மற்றும் பாதுகாக்க வேண்டிய பதிவு மாறும்."),
        docs: [doc(physical ? "Delivery address proof" : "Aadhaar-linked mobile if using Instant e-PAN", physical ? "அனுப்ப வேண்டிய முகவரி சான்று" : "Instant e-PANக்கு ஆதாருடன் இணைந்த கைபேசி"), doc("Payment confirmation, if shown", "காட்டப்பட்டால் கட்டண உறுதி")],
        portal: physical ? panRoadmap.portal : official("Instant e-PAN FAQ", "https://www.incometax.gov.in/iec/foportal/help/e-filing-generate-instant-e-pan-faq"),
        source: physical ? panSources[2] : panSources[3],
        tutorial: text(physical ? "PAN physical card fee application official India" : "Instant e-PAN eligibility official Income Tax Department", physical ? "PAN உடல் அட்டை கட்டணம் அதிகாரப்பூர்வ இந்தியா" : "Instant e-PAN தகுதி வருமான வரித்துறை தமிழில்"),
      },
      {
        number: 4,
        title: text("Submit, save the acknowledgement, and track", "சமர்ப்பித்து ரசீதைச் சேமித்து நிலையைப் பாருங்கள்"),
        office: text("PAN portal / authorised service centre", "PAN தளம் / அங்கீகரிக்கப்பட்ட சேவை மையம்"),
        time: panRoadmap.timeline,
        description: text("Submit only after reviewing the preview. Save the acknowledgement number, payment receipt if any, and the exact request you submitted. Use the official status option if the card or e-PAN does not arrive as expected.", "முன்னோட்டத்தைப் பார்த்த பிறகே சமர்ப்பிக்கவும். ரசீது எண், கட்டண ரசீது மற்றும் சமர்ப்பித்த கோரிக்கையைப் பாதுகாப்பாக வைத்திருங்கள். PAN அட்டை அல்லது e-PAN எதிர்பார்த்தபடி வராவிட்டால் அதிகாரப்பூர்வ நிலை பார்க்கும் வசதியைப் பயன்படுத்துங்கள்."),
        why: text("The acknowledgement is your proof of what was filed and the starting point for a correction or follow-up.", "ரசீது எண் என்ன சமர்ப்பிக்கப்பட்டது என்பதற்கான ஆதாரம்; தொடர்ந்து கேட்கவும் திருத்தம் செய்யவும் இது தேவை."),
        docs: [doc("Acknowledgement number", "ரசீது எண்"), doc("Payment receipt if applicable", "தேவைப்பட்டால் கட்டண ரசீது"), doc("Submitted form copy", "சமர்ப்பித்த படிவ நகல்")],
        portal: panRoadmap.portal,
        source: panSources[0],
        tutorial: text("how to track PAN application status official portal", "PAN விண்ணப்ப நிலையை அதிகாரப்பூர்வ தளத்தில் பார்ப்பது எப்படி"),
      },
      {
        number: 5,
        title: text(physical ? "Check the PAN record and physical delivery" : "Check the PAN record and save the e-PAN", physical ? "PAN பதிவையும் உடல் அட்டை அனுப்புதலையும் சரிபார்க்கவும்" : "PAN பதிவைச் சரிபார்த்து e-PAN-ஐ சேமிக்கவும்"),
        office: text("Income Tax Department / PAN service", "வருமான வரித்துறை / PAN சேவை"),
        time: text("Dispatch or portal timing — to confirm", "அஞ்சல் அல்லது தள நேரம் — உறுதி செய்யவும்"),
        description: text("After approval, check that the name and date of birth are correct. Keep the approved e-PAN PDF or card safely; do not apply for another PAN for the same person.", "ஒப்புதல் கிடைத்த பிறகு பெயர் மற்றும் பிறந்த தேதி சரியா என்பதைப் பாருங்கள். e-PAN PDF அல்லது அட்டையை பாதுகாப்பாக வைத்துக் கொள்ளுங்கள்; ஒரே நபருக்கு மீண்டும் PANக்கு விண்ணப்பிக்க வேண்டாம்."),
        why: text("A wrong PAN record can affect tax filing, banking, and identity checks later.", "தவறான PAN பதிவு வரி தாக்கல், வங்கி மற்றும் அடையாளச் சரிபார்ப்பில் பின்னர் சிக்கல் தரலாம்."),
        docs: [doc("Approved e-PAN or physical card", "ஒப்புதல் பெற்ற e-PAN அல்லது உடல் அட்டை"), doc("Acknowledgement for your records", "உங்கள் பதிவுக்கான ரசீது")],
        portal: panRoadmap.portal,
        source: panSources[3],
        tutorial: text("how to verify PAN details after approval official", "PAN ஒப்புதலுக்குப் பிறகு விவரங்களைச் சரிபார்ப்பது எப்படி"),
      },
    ];
  },
};

const voterRoadmap = {
  id: "voter-registration",
  category: "elections",
  code: "ECI-TN / ELECTOR / 03",
  stamp: text("ELECTOR", "வாக்காளர்"),
  title: text("Voter ID register or update", "வாக்காளர் அட்டை பதிவு அல்லது புதுப்பிப்பு"),
  shortTitle: text("Voter ID", "வாக்காளர் அட்டை"),
  summary: text("Use the right ECI form, keep residence proof ready, and expect a human verification step when the election office requires it.", "சரியான ECI படிவத்தைப் பயன்படுத்தி, முகவரி சான்றைத் தயாராக வைத்து, தேர்தல் அலுவலகம் கேட்கும் போது நேரடி சரிபார்ப்புக்கு தயாராகுங்கள்."),
  factors: [
    {
      id: "request",
      label: text("What do you need?", "உங்களுக்கு என்ன தேவை?"),
      options: [
        { id: "new", label: text("First-time registration", "முதல் பதிவு") },
        { id: "correction", label: text("Address correction / shift", "முகவரி திருத்தம் / மாற்றம்") },
      ],
    },
  ],
  defaults: { request: "new" },
  timeline: text("ERO / BLO processing time varies with verification and election roll schedule; to confirm", "ERO / BLO செயலாக்க நேரம் சரிபார்ப்பு மற்றும் தேர்தல் பட்டியல் கால அட்டவணையைப் பொறுத்தது; உறுதி செய்யவும்"),
  fee: text("No fee is shown for Form 6 or Form 8 submission; confirm on the current official channel", "Form 6 அல்லது Form 8 சமர்ப்பிப்புக்கு கட்டணம் காட்டப்படவில்லை; தற்போதைய அதிகாரப்பூர்வ வழியில் உறுதி செய்யவும்"),
  portal: official("ECI Voters' Services Portal", "https://voters.eci.gov.in/"),
  sources: voterSources,
  getSteps: (factors) => {
    const correction = factors.request === "correction";
    return [
      {
        number: 1,
        title: text(correction ? "Choose Form 8 for shifting or correction" : "Choose Form 6 for first registration", correction ? "மாற்றம் அல்லது திருத்தத்திற்கு Form 8 தேர்வு செய்யுங்கள்" : "முதல் பதிவுக்கு Form 6 தேர்வு செய்யுங்கள்"),
        office: text("ECI Voters' Services Portal", "ECI வாக்காளர் சேவை தளம்"),
        time: text("Start on the official portal", "அதிகாரப்பூர்வ தளத்தில் தொடங்குங்கள்"),
        description: correction ? text("Form 8 is used for shifting residence or correcting entries in an existing electoral record. Apply to the constituency for your new address when you move.", "ஏற்கனவே உள்ள வாக்காளர் பதிவில் முகவரி மாற்றம் அல்லது தகவல் திருத்தத்திற்கு Form 8 பயன்படும். புதிய முகவரி உள்ள தொகுதிக்கு விண்ணப்பிக்கவும்.") : text("Form 6 is the official application for inclusion of a new name in the electoral roll. Check the age and ordinary-residence requirements shown on the current form.", "வாக்காளர் பட்டியலில் புதிய பெயரைச் சேர்க்க Form 6 அதிகாரப்பூர்வ படிவம். தற்போதைய படிவத்தில் உள்ள வயது மற்றும் வழக்கமான வசிப்பு தகுதியைப் பாருங்கள்."),
        why: text("The form number tells the ERO what action you are asking for.", "நீங்கள் கேட்கும் நடவடிக்கை என்ன என்பதை படிவ எண் EROக்கு காட்டும்."),
        docs: [correction ? doc("Existing voter details / EPIC number", "ஏற்கனவே உள்ள வாக்காளர் விவரம் / EPIC எண்") : doc("Applicant details", "விண்ணப்பதாரர் விவரங்கள்"), correction ? doc("New address details", "புதிய முகவரி விவரங்கள்") : doc("Age and residence details", "வயது மற்றும் வசிப்பு விவரங்கள்")],
        portal: correction ? official("ECI Form 8", "https://voters.eci.gov.in/formspdf/Form_8_English.pdf") : official("ECI Form 6", "https://voters.eci.gov.in/formspdf/Form_6_English.pdf"),
        source: correction ? voterSources[2] : voterSources[1],
        tutorial: text(correction ? "ECI Form 8 voter address correction shifting residence official process" : "ECI Form 6 first time voter registration official process", correction ? "ECI Form 8 வாக்காளர் முகவரி மாற்றம் தமிழில்" : "ECI Form 6 முதல் வாக்காளர் பதிவு தமிழில்"),
      },
      {
        number: 2,
        title: text("Prepare an accepted age and residence proof", "ஏற்கப்படும் வயது மற்றும் முகவரி சான்றைத் தயாரிக்கவும்"),
        office: text("ECI document check", "ECI ஆவணச் சரிபார்ப்பு"),
        time: text("Before submission", "சமர்ப்பிக்கும் முன்"),
        description: text("Use the proof list in the current Form 6 or Form 8. Upload a clear copy and keep the original available. If none of the listed documents is available, the form guidance says field verification is mandatory.", "தற்போதைய Form 6 அல்லது Form 8-ல் உள்ள சான்றுப் பட்டியலைப் பயன்படுத்துங்கள். தெளிவான நகலைப் பதிவேற்றி, அசல் ஆவணத்தை வைத்திருங்கள். பட்டியலில் உள்ள சான்றுகள் எதுவும் இல்லையெனில் கள சரிபார்ப்பு கட்டாயம் என்று படிவ வழிகாட்டுதல் கூறுகிறது."),
        why: text("A clear proof helps the ERO/BLO verify the place and eligibility without guessing.", "தெளிவான சான்று ERO/BLOக்கு இடத்தையும் தகுதியையும் சரிபார்க்க உதவும்."),
        docs: [doc("Age proof from the current form list", "தற்போதைய படிவப் பட்டியலில் உள்ள வயது சான்று"), doc("Residence proof from the current form list", "தற்போதைய படிவப் பட்டியலில் உள்ள முகவரி சான்று"), doc("Recent photograph if the form asks for it", "படிவம் கேட்டால் சமீபத்திய புகைப்படம்")],
        portal: voterRoadmap.portal,
        source: voterSources[1],
        tutorial: text("voter registration accepted documents Form 6 Form 8 explained", "வாக்காளர் பதிவு Form 6 Form 8 ஏற்கப்படும் ஆவணங்கள் தமிழில்"),
      },
      {
        number: 3,
        title: text("Submit through the ECI or Tamil Nadu election service", "ECI அல்லது தமிழ்நாடு தேர்தல் சேவையில் சமர்ப்பிக்கவும்"),
        office: text("ECI portal / Tamil Nadu electoral services", "ECI தளம் / தமிழ்நாடு தேர்தல் சேவைகள்"),
        time: text("Save the acknowledgement immediately", "ரசீதை உடனே சேமிக்கவும்"),
        description: text("Review the constituency, mobile number, and uploaded proof before submitting. Save the application reference so you can check the status later.", "தொகுதி, கைபேசி எண் மற்றும் பதிவேற்றிய சான்றைச் சரிபார்த்து சமர்ப்பிக்கவும். பின்னர் நிலையைப் பார்க்க விண்ணப்ப குறிப்பு எண்ணைச் சேமிக்கவும்."),
        why: text("The reference number is the link between your online form and the election office file.", "உங்கள் ஆன்லைன் படிவத்தையும் தேர்தல் அலுவலக கோப்பையும் இணைப்பது குறிப்பு எண்."),
        docs: [doc("Completed Form 6 or Form 8", "நிறைவு செய்த Form 6 அல்லது Form 8"), doc("Uploaded proof files", "பதிவேற்றிய சான்றுகள்"), doc("Acknowledgement number", "ரசீது எண்")],
        portal: official("Tamil Nadu electoral services", "https://www.elections.tn.gov.in/Electoral_Services.aspx"),
        source: voterSources[3],
        tutorial: text("Tamil Nadu voter registration online ECI official portal step by step", "தமிழ்நாடு வாக்காளர் பதிவு ECI அதிகாரப்பூர்வ தளம் படிப்படியாக"),
      },
      {
        number: 4,
        title: text("Respond to BLO / ERO verification", "BLO / ERO சரிபார்ப்புக்கு பதிலளிக்கவும்"),
        office: text("Booth Level Officer / Electoral Registration Officer", "Booth Level Officer / Electoral Registration Officer"),
        time: voterRoadmap.timeline,
        description: text("A BLO may contact you or visit to verify residence and details. Keep the proof and application reference ready. Online submission does not always remove the need for an in-person check.", "முகவரி மற்றும் விவரங்களைச் சரிபார்க்க BLO தொடர்பு கொள்ளலாம் அல்லது நேரில் வரலாம். சான்றுகளையும் விண்ணப்ப எண்ணையும் தயாராக வைத்திருங்கள். ஆன்லைன் விண்ணப்பம் இருப்பதால் நேரடி சரிபார்ப்பு எப்போதும் தவிர்க்கப்படாது."),
        why: text("The election roll is a public record and the officer must verify the person and ordinary residence.", "வாக்காளர் பட்டியல் பொது பதிவு என்பதால் நபரையும் வழக்கமான வசிப்பிடத்தையும் அதிகாரி சரிபார்க்க வேண்டும்."),
        docs: [doc("Original residence proof", "அசல் முகவரி சான்று"), doc("Application reference", "விண்ணப்ப குறிப்பு எண்"), doc("Existing EPIC if correcting", "திருத்தம் என்றால் ஏற்கனவே உள்ள EPIC")],
        portal: official("Tamil Nadu BLO contact search", "https://www.erolls.tn.gov.in/blo/"),
        source: voterSources[4],
        tutorial: text("BLO voter field verification what to expect India", "வாக்காளர் BLO கள சரிபார்ப்பில் என்ன நடக்கும் தமிழில்"),
        human: true,
      },
      {
        number: 5,
        title: text("Check the decision and voter record", "முடிவையும் வாக்காளர் பதிவையும் சரிபார்க்கவும்"),
        office: text("ECI Voters' Services Portal", "ECI வாக்காளர் சேவை தளம்"),
        time: text("Roll update and e-EPIC timing — to confirm", "பட்டியல் புதுப்பிப்பு மற்றும் e-EPIC நேரம் — உறுதி செய்யவும்"),
        description: text("Use the reference number to check the result. If approved, check your electoral-roll details and use the official portal options for e-EPIC or voter information when available.", "குறிப்பு எண்ணைப் பயன்படுத்தி முடிவைப் பாருங்கள். ஒப்புதல் கிடைத்தால் வாக்காளர் பட்டியல் விவரங்களைச் சரிபார்த்து, கிடைக்கும் போது e-EPIC அல்லது வாக்காளர் தகவலுக்கான அதிகாரப்பூர்வ வசதிகளைப் பயன்படுத்துங்கள்."),
        why: text("Approval is not the end of checking: your name, constituency, and details should still be correct.", "ஒப்புதல் கிடைத்ததும் சரிபார்ப்பது முடிவல்ல; பெயர், தொகுதி மற்றும் விவரங்கள் சரியா பார்க்க வேண்டும்."),
        docs: [doc("Application reference", "விண்ணப்ப குறிப்பு எண்"), doc("EPIC / e-EPIC details if issued", "வழங்கப்பட்டால் EPIC / e-EPIC விவரங்கள்")],
        portal: voterRoadmap.portal,
        source: voterSources[0],
        tutorial: text("how to check voter application status and e-EPIC official", "வாக்காளர் விண்ணப்ப நிலை மற்றும் e-EPIC அதிகாரப்பூர்வமாக பார்ப்பது எப்படி"),
      },
    ];
  },
};

export const ROADMAPS = [propertyRoadmap, panRoadmap, voterRoadmap];

export const COMING_SOON = [
  { id: "birth-registration", title: text("Birth registration", "பிறப்புப் பதிவு") },
  { id: "driving-renewal", title: text("Driving licence renewal", "ஓட்டுநர் உரிமம் புதுப்பிப்பு") },
  { id: "ration-transfer", title: text("Ration card transfer", "குடும்ப அட்டை மாற்றம்") },
  { id: "business-registration", title: text("Business registration", "வணிகப் பதிவு") },
];

export const getTutorialUrl = (query, language) => {
  const localized = query?.[language] || query?.en || query || "Tamil Nadu government service tutorial";
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(localized)}`;
};

export const getAssistantReply = (query, language) => {
  const normalized = query.toLowerCase();
  if (["patta", "inherit", "property", "legal heir", "பட்டா", "வாரிசு", "சொத்து"].some((word) => normalized.includes(word))) {
    return text(
      "For inherited property, start with the death certificate and confirm whether a Legal Heir Certificate is needed. Then ask the Taluk office or official Tamil Nadu e-Services route whether the land should become a joint patta or an individual mutation; multiple heirs may need consent, release, or partition papers, so that part is to confirm. A VAO, RI, or revenue officer may still need to verify records or the site in person.",
      "வாரிசு சொத்துக்கு முதலில் இறப்புச் சான்றிதழைத் தயாராக வைத்து, சட்ட வாரிசு சான்றிதழ் தேவையா என்று உறுதி செய்யுங்கள். பின்னர் கூட்டு பட்டாவா அல்லது தனிப்பட்ட பட்டா மாற்றமா என்பதை வட்டாட்சியர் அலுவலகம் அல்லது தமிழ்நாடு இ-சேவைகள் வழியில் கேளுங்கள்; பல வாரிசுகள் இருந்தால் ஒப்புதல், உரிமை விலகல் அல்லது பாகப்பிரிவு ஆவணம் தேவைப்படலாம் — இதை உறுதி செய்ய வேண்டும். VAO, RI அல்லது வருவாய் அலுவலர் பதிவையோ நிலத்தையோ நேரில் சரிபார்க்கலாம்.",
    );
  }
  if (["pan", "permanent account", "பான்"].some((word) => normalized.includes(word))) {
    return text(
      "For a new PAN use the current official PAN application route; for a correction use the PAN change or correction form. Keep proof of identity, address, and date of birth ready, and include existing PAN details when correcting. Choose e-PAN or a physical card only after checking the current official fee and eligibility.",
      "புதிய PANக்கு தற்போதைய அதிகாரப்பூர்வ PAN விண்ணப்ப வழியைப் பயன்படுத்துங்கள்; திருத்தத்திற்கு PAN மாற்றம் அல்லது திருத்தப் படிவத்தைப் பயன்படுத்துங்கள். அடையாளம், முகவரி, பிறந்த தேதி சான்றுகளைத் தயாராக வைத்து, திருத்தம் என்றால் ஏற்கனவே உள்ள PAN விவரங்களையும் சேர்க்கவும். e-PAN அல்லது உடல் அட்டையைத் தேர்வு செய்வதற்கு முன் தற்போதைய கட்டணம் மற்றும் தகுதியைச் சரிபார்க்கவும்.",
    );
  }
  if (["voter", "epic", "electoral", "form 6", "form 8", "வாக்காளர்", "தேர்தல்"].some((word) => normalized.includes(word))) {
    return text(
      "Use Form 6 for a first voter registration and Form 8 for shifting or correcting an existing voter record. Submit through the ECI Voters' Services Portal or Tamil Nadu election service, then expect ERO or BLO verification; some cases require an in-person check. Vazhikaati cannot replace that field verification.",
      "முதல் வாக்காளர் பதிவுக்கு Form 6-ஐவும், ஏற்கனவே உள்ள பதிவை மாற்றம் அல்லது திருத்தம் செய்ய Form 8-ஐவும் பயன்படுத்துங்கள். ECI வாக்காளர் சேவை தளம் அல்லது தமிழ்நாடு தேர்தல் சேவையில் சமர்ப்பித்து, ERO அல்லது BLO சரிபார்ப்புக்கு தயாராகுங்கள்; சில வழக்குகளில் நேரடி சரிபார்ப்பு தேவைப்படும். அந்த கள சரிபார்ப்பை வழிகாட்டி மாற்றாது.",
    );
  }
  return text(
    "I can help with inherited-property patta mutation, PAN applications or corrections, and voter registration or updates. This local V1 assistant does not cover other government services yet. Ask about one of those three flows and I’ll keep the answer short.",
    "வாரிசு சொத்து பட்டா மாற்றம், PAN விண்ணப்பம் அல்லது திருத்தம், வாக்காளர் பதிவு அல்லது புதுப்பிப்பு பற்றி உதவ முடியும். இந்த உள்ளூர் V1 உதவியாளர் இப்போது மற்ற அரசு சேவைகளை உள்ளடக்கவில்லை. இந்த மூன்று சேவைகளில் ஒன்றைப் பற்றி கேளுங்கள்; சுருக்கமாக பதிலளிப்பேன்.",
  );
};

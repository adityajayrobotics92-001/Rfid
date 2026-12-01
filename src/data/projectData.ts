import type {
  NavItem,
  HardwareComponent,
  CircuitGroup,
  GpioPinRow,
  DiscrepancyItem,
  WorkingStep,
  FirmwareSection,
  ApiEndpoint,
  TestCaseItem,
  TroubleshootingItem,
  FaqItem,
  PresentationSlide,
} from '../types/documentation';

export const SOURCE_DOCUMENTATION_NOTICE = {
  title: 'Primary Technical References & Audit Transparency',
  summary:
    'All technical specifications, GPIO pin allocations, dual-core FreeRTOS architecture, Google Apps Script backend code, and ESP32 firmware excerpts on this portal are derived directly from the attached 20-page Engineering Report (Hardware v1.0 Production Release) and the actual Master Hardware Circuit Diagram.',
  verifiedItems: [
    '20-page PDF Engineering Report (/assets/aistudio/RFID_Attendance_System_ESP32_Project_Report_058ec337.pdf)',
    'Actual Master Electrical Wiring Schematic (/assets/aistudio/RFID_Attendance_System_ESP32_Circuit_Diagram_935a31e8.png)',
    'Production Firmware v1.0 C++ Source Excerpts (Report Pages 16–19) & Google Apps Script Code.gs (Page 14)',
    'Verified GPIO Mapping: RC522 (5/18/19/23/27), I2C LCD 0x27 (21/22), TTP223 (4), LEDs (32/33), Buzzer (25)',
  ],
  unbundledNotice:
    'Important Audit Notes: (1) Example Wi-Fi credentials in Page 16 are masked for security; (2) Functions called in the report but omitted from Pages 16–19 (such as updateIdleDisplay(), server.on() handlers, and LittleFS queue replay) are explicitly flagged rather than invented; (3) Differences between the circuit diagram, report text, and the v3.0.0 binary filename are documented transparently; (4) The binary file RFID_Attendance_System_ESP32_v3.0.0.bin is not attached in this workspace.',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', group: 'Overview' },
  {
    id: 'overview',
    label: 'Project Overview',
    group: 'Overview',
    subsections: [
      { id: 'overview-comparison', label: 'Manual vs RFID' },
      { id: 'overview-objectives', label: 'Objectives & Scope' },
    ],
  },
  { id: 'components', label: 'Components', group: 'Hardware & Circuit' },
  {
    id: 'circuit',
    label: 'Circuit Diagram',
    group: 'Hardware & Circuit',
    subsections: [
      { id: 'circuit-groups', label: 'Wiring Groups A-F' },
      { id: 'circuit-discrepancies', label: 'Diagram vs Report Audit' },
      { id: 'circuit-gpio-table', label: 'GPIO Mapping Table' },
    ],
  },
  { id: 'working', label: 'Working Principle', group: 'Hardware & Circuit' },
  { id: 'checkin-checkout', label: 'Demonstration', group: 'Hardware & Circuit' },
  { id: 'software-architecture', label: 'Software Stack', group: 'Firmware & Code' },
  { id: 'firmware', label: 'Code Explanation', group: 'Firmware & Code' },
  { id: 'bin-flashing', label: 'Firmware & BIN', group: 'Firmware & Code' },
  { id: 'web-architecture', label: 'Web Architecture', group: 'Cloud & API' },
  { id: 'google-sheets', label: 'Google Sheets', group: 'Cloud & API' },
  { id: 'system-diagrams', label: 'Architecture Diagrams', group: 'Cloud & API' },
  { id: 'offline-operation', label: 'Offline Operation', group: 'Cloud & API' },
  { id: 'testing', label: 'Testing', group: 'Exhibition & Docs' },
  { id: 'applications', label: 'Applications', group: 'Exhibition & Docs' },
  { id: 'future-scope', label: 'Future Scope', group: 'Exhibition & Docs' },
  { id: 'faq', label: 'FAQ', group: 'Exhibition & Docs' },
  {
    id: 'creators',
    label: 'Project Team',
    group: 'Exhibition & Docs',
    subsections: [
      { id: 'creators-team', label: 'Project Development Team' },
      { id: 'project-credits', label: 'Project Credits' },
    ],
  },
  { id: 'documentation', label: 'Documentation', group: 'Exhibition & Docs' },
];

export const PROJECT_CREATORS = [
  {
    name: 'Himnesh Yadav',
    initials: 'HY',
    role: 'Project Developer',
    focus: 'Hardware Setup, ESP32 Integration, RFID Reader Interfacing, Circuit Connections, System Development & Overall Execution',
    summary:
      'Project Developer handling hardware assembly, ESP32 integration, MFRC522 RFID reader interfacing, circuit connections, end-to-end system build, and execution.',
  },
  {
    name: 'Shourya Singh Rajput',
    initials: 'SSR',
    role: 'Project Developer',
    focus: 'Firmware Logic, Attendance Workflow, Wi-Fi Integration, Web Dashboard, Google Sheets Sync, Testing & Documentation',
    summary:
      'Project Developer handling firmware logic, Check-In/Check-Out attendance workflow, Wi-Fi connectivity, web dashboard setup, Google Sheets synchronization, testing, and documentation.',
  },
];

export const PROJECT_MENTOR = {
  name: 'Aditya Jain',
  initials: 'AJ',
  role: 'Technical Guide & Project Contributor',
  focus: 'Technical Guidance, Robotics & Embedded Systems Training, Architecture Suggestions, Troubleshooting Support & Project Review',
  summary:
    'Supported the student developers as Technical Guide & Project Contributor—assisting with robotics and embedded systems training, architecture suggestions, troubleshooting, and project review.',
};

export const PROJECT_CREDITS = {
  projectTitle: 'RFID Smart Attendance System',
  developers: 'Himnesh Yadav & Shourya Singh Rajput',
  developersRole: 'Project Developers',
  guideAndContributor: 'Aditya Jain',
  guideAndContributorRole: 'Technical Guide & Project Contributor',
  technology: 'ESP32, RFID RC522, IoT, Wi-Fi and Google Sheets Integration',
  referenceIntegrityNote:
    'Project presentation website developed for the RFID Smart Attendance System built by Project Developers Himnesh Yadav & Shourya Singh Rajput, with technical guidance and contribution by Aditya Jain. Technical schematics, firmware code listings, and architecture specifications faithfully reference the attached 20-page Engineering Report PDF and Master Hardware Circuit Diagram without altering original reference document authorship or ownership.',
};

export const PROJECT_OVERVIEW = {
  whatIsRfidAttendance: {
    simple:
      'An RFID attendance system lets a student tap an ID card near a reader to record their arrival or departure automatically in less than a second, without paper roll calls.',
    technical:
      'Described in Report Section 1.1–1.2 (Pages 1–2), this standalone ESP32 Dual-Core Xtensa LX6 (240 MHz) terminal interrogates 13.56 MHz ISO/IEC 14443-A passive cards via an MFRC522 SPI transceiver, latches Check-In / Check-Out direction via a TTP223 capacitive touch IC, renders sub-120ms feedback on a 16x2 I2C LCD (0x27) with Green/Red LEDs and an active buzzer, hosts an embedded HTTP dashboard on port 80, buffers offline records in LittleFS SPI flash, and syncs directly to Google Sheets via Google Apps Script.',
  },
  problemStatement:
    'Traditional manual roll calls and paper attendance sheets waste instructional time, suffer from clerical transcription errors when copying records into spreadsheets, lack accurate Check-In vs. Check-Out timestamps, and rely on paid external cloud brokers or manual server maintenance.',
  proposedSolution:
    'A self-contained ESP32 edge attendance terminal (Report Hardware v1.0, Page 1) combining contactless 13.56 MHz RFID identification, capacitive Check-In/Check-Out toggling, deterministic dual-core workload partitioning (Core 1 real-time I/O, Core 0 networking), LittleFS offline flash queuing, an embedded REST web dashboard, and zero-cost serverless Google Sheets synchronization via LockService-protected Google Apps Script.',
  manualVsRfid: [
    {
      criterion: 'Identification Speed',
      manual: '5–15 seconds per student during verbal roll call',
      rfid: 'Sub-120ms local feedback (22 ms typical SPI UID read, Page 6)',
    },
    {
      criterion: 'Database & Digitization',
      manual: 'Paper sheets typed manually into spreadsheets later',
      rfid: 'Direct HTTPS POST to Google Apps Script -> Google Sheets ledger (Page 12–14)',
    },
    {
      criterion: 'Direction Tracking',
      manual: 'Usually marks presence once without arrival/departure pairing',
      rfid: 'Bidirectional Check-In & Check-Out toggled via TTP223 touch sensor (Page 6)',
    },
    {
      criterion: 'Offline Resilience',
      manual: 'Paper survives outages but requires manual transcription',
      rfid: 'Non-volatile LittleFS NDJSON flash queue buffers scans and replays on reconnect (Page 6, 11)',
    },
    {
      criterion: 'Administration & Setup',
      manual: 'Requires physical spreadsheet access or manual roll sheets',
      rfid: 'Embedded ESP32 Web UI + /api/enroll + Captive Portal fallback (Page 5, 10–11)',
    },
  ],
  objectives: [
    'Achieve sub-120ms local attendance feedback by isolating real-time I/O on Core 1 and networking on Core 0 (Report Page 1, 15).',
    'Track bidirectional Check-In and Check-Out scans using a solid-state TTP223 capacitive touch toggle (Report Page 2, 6).',
    'Eliminate external proxy servers and recurring SaaS fees via direct Google Apps Script HTTPS integration (Report Page 1, 20).',
    'Guarantee zero data loss during Wi-Fi drops using append-only LittleFS flash queuing (Report Page 6, 11).',
    'Provide an embedded HTTP dashboard & REST API (/api/status, /api/logs, /api/enroll, /api/clear, /api/config) for local administration (Report Page 10–11).',
  ],
  scope:
    'Engineered for educational institutions, universities, corporate workspaces, R&D labs, and manufacturing facilities seeking low-cost, multi-terminal contactless attendance logging (Report Page 1, 20).',
  keyFeatures: [
    '13.56 MHz contactless MFRC522 interrogation (35–55 mm nominal range, Page 2)',
    'TTP223 capacitive touch direction toggle on GPIO 4 (Active HIGH, Page 4, 6)',
    '16x2 Character I2C LCD (PCF8574 @ 0x27) with custom Wi-Fi, Check, and Arrow glyphs (Page 16–17)',
    'Green LED (GPIO 32), Red LED (GPIO 33), and 5V Active Buzzer (GPIO 25) multi-sensory annunciation',
    'Non-strapping GPIO selection (4, 5, 18, 19, 21, 22, 23, 25, 27, 32, 33) for crash-free boot cycles (Page 5)',
    '4 MB SPI Flash LittleFS offline queue + SRAM ring buffer + embedded Web UI (Page 11)',
    'Google Apps Script LockService concurrency control + dual-sheet schema (Attendance_Logs & Student_List, Page 12–14)',
  ],
  advantages: [
    'Zero recurring SaaS subscription cost using free Google Cloud / Apps Script infrastructure (Page 20).',
    'Institutional data sovereignty—records live inside the school/company’s private Google Sheet (Page 20).',
    'Horizontally scalable across multiple terminals using LockService concurrency arbitration (Page 13, 20).',
    'Works offline across power/Wi-Fi disruptions via LittleFS non-volatile flash storage (Page 6, 11).',
  ],
  limitations: [
    'RFID cards authenticate possession of the tag rather than biometric identity (mitigated by future fingerprint fusion on Page 20).',
    'MFRC522 strictly requires 3.3V logic/supply and a 15 mm metallic antenna keep-out zone (Page 3).',
    'The Page 19 firmware prototype uses client.setInsecure() for lightweight RAM footprint rather than pinned TLS root CAs (Page 19).',
    'Full C++ handlers for the documented WebServer REST routes, FreeRTOS task creation, and LittleFS queue replay are described architecturally (Pages 10–15) but omitted from the printed source excerpts (Pages 16–19).',
  ],
};

export const HARDWARE_COMPONENTS: HardwareComponent[] = [
  {
    id: 'esp32',
    number: 1,
    name: 'ESP32 Development Board (ESP32-WROOM-32, 30-Pin)',
    shortName: 'ESP32-WROOM-32',
    protocol: 'Wi-Fi 802.11 b/g/n · VSPI · I2C · GPIO',
    voltage: '5.0V USB Input / 3.3V Logic',
    gpioSummary: '11 Non-Strapping GPIOs Mapped',
    introduction:
      'The Espressif ESP32 NodeMCU 30-pin development board (designator U1, Report Page 4) acts as the dual-core 240 MHz microcontroller and Wi-Fi gateway.',
    whatItDoes:
      'Orchestrates real-time RC522 RFID polling, capacitive touch debouncing, 16x2 I2C LCD display rendering, LED/buzzer alerts, LittleFS flash queuing, the embedded HTTP web server, and HTTPS POST requests to Google Apps Script.',
    howItWorks:
      'Dual-core Xtensa 32-bit LX6 processors (520 KB SRAM, 4 MB SPI Flash, Page 2) allow separating time-critical I/O (Core 1) from Wi-Fi/TLS/LittleFS networking (Core 0) as designed in Report Section 7.1 (Page 15).',
    workingPrinciple:
      'Communicates over hardware VSPI (MFRC522), hardware I2C at 100 kHz (PCF8574 LCD), digital input polling (TTP223), and digital outputs (LEDs/buzzer), while avoiding boot-strapping pins GPIO 0, 2, 12, and 15 (Report Page 5).',
    specifications: [
      { label: 'Core MCU', value: 'Xtensa Dual-Core 32-bit LX6 @ 240 MHz (Page 2)' },
      { label: 'Memory', value: '520 KB SRAM · 4 MB SPI Flash (1.5 MB LittleFS, Page 2)' },
      { label: 'Current Draw', value: '80 mA Idle / 380 mA Peak Wi-Fi TX (Page 2)' },
      { label: 'Bootstrapping Safety', value: 'Avoids GPIO 0, 2, 12, 15 (Page 5)' },
      { label: 'Operating Temp', value: '-10°C to +65°C (Page 2)' },
    ],
    pinConfiguration: [
      { pin: '3V3 / GND', connection: 'RC522 VCC, TTP223 VCC, Cap (+), Common GND', role: 'Regulated 3.3V logic rail & Star GND' },
      { pin: 'VIN (5V)', connection: '16x2 I2C LCD VCC', role: '5V supply for LCD & backlight' },
      { pin: 'GPIO 5, 18, 19, 23, 27', connection: 'RC522 (SDA/SS, SCK, MISO, MOSI, RST)', role: 'Hardware VSPI + Reset' },
      { pin: 'GPIO 21, 22', connection: 'I2C LCD (SDA, SCL)', role: '100 kHz I2C bus' },
      { pin: 'GPIO 4', connection: 'TTP223 I/O (OUT)', role: 'Active HIGH touch input' },
      { pin: 'GPIO 32, 33, 25', connection: 'Green LED, Red LED, Buzzer', role: 'Status annunciators' },
    ],
    whyUsed:
      'Dual-core architecture, built-in 2.4 GHz Wi-Fi with TLS support, 4 MB flash for LittleFS, and low cost remove the need for external Wi-Fi shields or separate servers (Report Page 1–2).',
    communicationWithEsp32:
      'Acts as master controller across VSPI, I2C, and digital GPIOs.',
    practicalRole:
      'Executes the entire edge workflow from card detection to cloud sync and offline queue recovery.',
    electricalConsiderations:
      'GPIOs are strictly 3.3V tolerant. Keep GPIO 0, 2, 12, and 15 disconnected from peripherals to guarantee clean power-on flash booting (Report Page 5).',
    sourceNote: 'Report Sections 1.3, 2.3–2.5 (Pages 2–5) & Master Circuit Diagram.',
    diagramRegion: { left: 32, top: 11, width: 37, height: 39 },
  },
  {
    id: 'rc522',
    number: 2,
    name: 'MFRC522 13.56 MHz RFID Reader Module (HW-126)',
    shortName: 'RFID-RC522',
    protocol: 'VSPI (up to 10 MHz)',
    voltage: '3.3V Strictly',
    gpioSummary: 'SS:5 · SCK:18 · MISO:19 · MOSI:23 · RST:27',
    introduction:
      'NXP MFRC522-based 13.56 MHz HF RFID reader/writer module (designator U2, Report Page 4; HW-126 PCB shown on right side of Circuit Diagram).',
    whatItDoes:
      'Generates a 13.56 MHz electromagnetic carrier to energize passive ISO/IEC 14443 Type A cards and reads their 4-byte or 7-byte UID.',
    howItWorks:
      'Performs inductive RF coupling and ISO/IEC 14443-A anti-collision cascade sequences to isolate one card UID cleanly, then transfers UID bytes to the ESP32 via hardware VSPI (Report Page 6).',
    workingPrinciple:
      'Mutual magnetic induction at 13.56 MHz between the etched PCB loop coil and the tag’s internal LC coil. Requires a 15 mm metallic keep-out zone around the antenna coil (Report Page 3, Principle 3).',
    specifications: [
      { label: 'Frequency', value: '13.56 MHz HF (ISO/IEC 14443 Type A, Page 2)' },
      { label: 'Supported Cards', value: 'MIFARE Classic 1K / 4K, Ultralight (Page 2)' },
      { label: 'Tap Range', value: '35 mm – 55 mm nominal (>40 mm via 1.2mm pocket, Page 2, 7)' },
      { label: 'Supply Voltage', value: 'Regulated 3.3V DC (Never 5V)' },
      { label: 'SPI Trace Rule', value: 'Keep SPI lines < 80 mm with continuous GND (Page 3)' },
    ],
    pinConfiguration: [
      { pin: 'SDA (SS)', connection: 'ESP32 GPIO 5 (Dark Green)', role: 'Active-LOW SPI Slave Select' },
      { pin: 'SCK', connection: 'ESP32 GPIO 18 (Grey)', role: 'Hardware SPI Clock' },
      { pin: 'MOSI', connection: 'ESP32 GPIO 23 (Purple)', role: 'Master Out Slave In' },
      { pin: 'MISO', connection: 'ESP32 GPIO 19 (Green)', role: 'Master In Slave Out' },
      { pin: 'IRQ', connection: 'Unconnected', role: 'Deterministic 20 Hz polling used instead (Page 15)' },
      { pin: 'GND', connection: 'Common GND (Black)', role: 'Star Ground return' },
      { pin: 'RST', connection: 'ESP32 GPIO 27 (Orange)', role: 'Hardware power-down & reset' },
      { pin: '3.3V', connection: 'ESP32 3V3 + Decoupling Cap (Red)', role: '3.3V supply rail' },
    ],
    whyUsed:
      'Reliable 13.56 MHz transceiver with hardware SPI throughput (22 ms typical read latency, Page 6) and native 3.3V ESP32 compatibility.',
    communicationWithEsp32:
      'Hardware VSPI bus (GPIO 5, 18, 19, 23) + Reset (GPIO 27); Report Page 15 notes 50 ms (20 Hz) polling was chosen over IRQ interrupts to prevent RF noise false-triggers.',
    practicalRole:
      'Acquires every student/employee card UID at the door.',
    electricalConsiderations:
      'Strictly 3.3V only. Keep metal screws/copper pours >= 15 mm clear of the PCB coil, and keep SPI wires < 80 mm (Report Page 3).',
    sourceNote: 'Report Pages 2–6, 15 & Right Side of Circuit Diagram (HW-126).',
    diagramRegion: { left: 75, top: 9, width: 22, height: 59 },
  },
  {
    id: 'rfid-tags',
    number: 3,
    name: '13.56 MHz Passive RFID Cards / Keyfobs',
    shortName: 'RFID Cards & Tags',
    protocol: 'ISO/IEC 14443 Type A',
    voltage: 'Passive (RF Powered)',
    gpioSummary: 'Inductive RF Link to RC522',
    introduction:
      'Passive contactless MIFARE Classic 1K / 4K PVC smart cards or keyfobs issued to students and staff (Report Page 2, 6).',
    whatItDoes:
      'Carries a factory-assigned 4-byte or 7-byte Unique Identifier (UID) mapped to the student’s record in the Google Sheets Student_List tab (Report Page 12).',
    howItWorks:
      'An embedded copper coil harvests energy from the RC522 13.56 MHz magnetic field to power the transponder chip and transmit its UID via load modulation.',
    workingPrinciple:
      'Passive LC resonant energy harvesting + ISO/IEC 14443-A anti-collision framing with parity verification (Report Page 6).',
    specifications: [
      { label: 'Protocol', value: 'ISO/IEC 14443 Type A (Page 2, 6)' },
      { label: 'Card Families', value: 'MIFARE Classic 1K / 4K (Page 2)' },
      { label: 'UID Length', value: '4-byte or 7-byte Hex String (Page 6)' },
      { label: 'Power Source', value: 'Passive RF energy harvesting (battery-free)' },
    ],
    pinConfiguration: [
      { pin: 'Internal LC Coil', connection: '13.56 MHz coupling to RC522 PCB antenna', role: 'Wireless power & UID data link' },
    ],
    whyUsed:
      'Zero battery maintenance, instant tap recognition through thin 1.2 mm polymer enclosure pockets (Page 7), and unique hardware UIDs.',
    communicationWithEsp32:
      'Tag ↔ 13.56 MHz RF ↔ MFRC522 ↔ VSPI ↔ ESP32.',
    practicalRole:
      'Serves as the student or employee identification token for every Check-In and Check-Out event.',
    electricalConsiderations:
      'Metal backing detunes the 13.56 MHz LC tank; avoid sticking tags directly onto unshielded metal phone cases.',
    sourceNote: 'Report Sections 1.3, 3.4, 6.2 (Pages 2, 6, 12). Note: Physical cards are external to the wiring diagram.',
    diagramRegion: { left: 75, top: 10, width: 22, height: 34 },
  },
  {
    id: 'ttp223',
    number: 4,
    name: 'TTP223 Capacitive Touch Sensor Module (HW-763)',
    shortName: 'TTP223 Touch Sensor',
    protocol: 'Digital GPIO (Active HIGH)',
    voltage: '3.3V Regulated',
    gpioSummary: 'OUT (I/O): GPIO 4',
    introduction:
      'Solid-state Tontek TTP223 capacitive touch switch module (designator U3, Report Page 4; HW-763 red PCB in Circuit Diagram).',
    whatItDoes:
      'Toggles the attendance mode between Check-In and Check-Out when tapped, latching direction context to subsequent RFID card scans (Report Page 2, 6).',
    howItWorks:
      'When a finger touches the capacitive pad (or 0.60 mm recessed finger dish on the enclosure, Page 9), body capacitance shifts the TTP223 RC timing and drives the I/O pin Active HIGH (3.3V).',
    workingPrinciple:
      'Capacitive charge sensing + software debounce in firmware (Report Page 2/6 cite 50 ms filter; Page 16 code sets TOUCH_DEBOUNCE_MS = 250).',
    specifications: [
      { label: 'IC Controller', value: 'Tontek TTP223 (HW-763 breakout, Page 4)' },
      { label: 'Supply', value: 'Regulated 3.3V from ESP32 3V3 pin (Circuit Diagram)' },
      { label: 'Output Polarity', value: 'Active HIGH momentary trigger (Page 2, 4)' },
      { label: 'Pull State', value: 'ESP32 internal pull-down / digitalRead(4) (Page 4, 18)' },
    ],
    pinConfiguration: [
      { pin: 'GND', connection: 'Common GND (Black)', role: '0V reference' },
      { pin: 'I/O (OUT)', connection: 'ESP32 GPIO 4 / D4 (Magenta)', role: 'Active HIGH toggle pulse' },
      { pin: 'VCC', connection: 'ESP32 3V3 (Red)', role: '3.3V supply' },
    ],
    whyUsed:
      'Eliminates mechanical switch bounce/wear and mounts flush behind a 3D-printed concave finger dish (Report Page 7, 9).',
    communicationWithEsp32:
      'Single-wire digital logic read on GPIO 4 (`digitalRead(PIN_TOUCH_BTN) == HIGH`, Page 18).',
    practicalRole:
      'Lets students or staff switch between Check-In and Check-Out with a 30 ms audible chirp confirmation (Page 6, 18).',
    electricalConsiderations:
      'Powered at 3.3V so output never exceeds ESP32 GPIO limits. Keep hands off the pad at power-up for baseline calibration.',
    sourceNote: 'Report Pages 2, 4, 6, 16, 18 & Circuit Diagram (HW-763).',
    diagramRegion: { left: 22, top: 27, width: 10, height: 22 },
  },
  {
    id: 'lcd',
    number: 5,
    name: '16x2 Character LCD Display + PCF8574 I2C Module',
    shortName: '16x2 I2C LCD',
    protocol: 'I2C (100 kHz, Address 0x27)',
    voltage: '5V VCC (VIN) · 3.3V I2C Pull-Ups',
    gpioSummary: 'SDA: GPIO 21 · SCL: GPIO 22',
    introduction:
      'Hitachi HD44780 16x2 alphanumeric LCD paired with a PCF8574 I2C backpack (designator DISP1, Report Page 4; bottom-left of Circuit Diagram).',
    whatItDoes:
      'Displays startup banners, Wi-Fi IP / "Offline Ready", active mode (Check-In / Check-Out) with custom glyphs, scanned UIDs, user names, and error notices.',
    howItWorks:
      'Receives 100 kHz I2C packets from ESP32 GPIO 21 (SDA) and GPIO 22 (SCL) at address 0x27 and translates them into 4-bit parallel LCD commands plus custom 5x8 bitmaps (glyphWiFi, glyphCheck, glyphArrow, Page 16–17).',
    workingPrinciple:
      'Open-drain I2C serial-to-parallel expansion via PCF8574. Report Page 3 Principle 2 specifies 4.7 kΩ pull-up resistors tied strictly to the 3.3V rail so 5V does not leak into ESP32 I2C pins.',
    specifications: [
      { label: 'Format', value: '16 Characters × 2 Lines (4-bit mode, Page 5)' },
      { label: 'I2C Address', value: '0x27 (Page 2, 16)' },
      { label: 'Bus Speed', value: '100 kHz Standard I2C (Page 4, 5)' },
      { label: 'Supply', value: '5V from ESP32 VIN pin (Orange wire in diagram)' },
    ],
    pinConfiguration: [
      { pin: 'GND', connection: 'Common GND (Black)', role: '0V reference' },
      { pin: 'VCC', connection: 'ESP32 VIN 5V (Orange)', role: '5V LCD & backlight power' },
      { pin: 'SDA', connection: 'ESP32 GPIO 21 / D21 (Blue)', role: 'I2C Serial Data' },
      { pin: 'SCL', connection: 'ESP32 GPIO 22 / D22 (Magenta)', role: 'I2C Serial Clock' },
    ],
    whyUsed:
      'Gives immediate visual clarity at the terminal using only 2 GPIOs instead of 6–10 parallel wires.',
    communicationWithEsp32:
      'Hardware I2C (`Wire.begin(21, 22)`) driven by `LiquidCrystal_I2C lcd(0x27, 16, 2)` (Pages 16–17).',
    practicalRole:
      'Guides users during card tapping and prints real-time confirmation ("Check-In OK" / "Saved to Offline", Page 19).',
    electricalConsiderations:
      'Backpack runs on 5V VIN for bright contrast, while I2C pull-ups should be referenced to 3.3V (4.7 kΩ to 3.3V, Report Page 3) to protect ESP32 pins.',
    sourceNote: 'Report Pages 2–5, 16–19 & Bottom-Left of Circuit Diagram.',
    diagramRegion: { left: 2, top: 65, width: 35, height: 29 },
  },
  {
    id: 'green-led',
    number: 6,
    name: '5mm High-Intensity Green Status LED',
    shortName: 'Green LED',
    protocol: 'Digital Output (Active HIGH)',
    voltage: '3.3V GPIO via 220Ω',
    gpioSummary: 'Anode (+): GPIO 32',
    introduction:
      'Diffused 5mm green LED (designator LED1, Report Page 4) mounted on the front bezel aperture (∅ 5.05 mm friction fit, Page 9).',
    whatItDoes:
      'Lights up HIGH upon authorized/processed RFID card scans (Page 4, 6, 18) to give unmistakable positive visual feedback.',
    howItWorks:
      'GPIO 32 (`PIN_LED_GREEN`) switches to 3.3V HIGH, driving current through the series 220Ω resistor (`220R Both`) into the LED anode and returning to Common GND.',
    workingPrinciple:
      'Forward-biased semiconductor electroluminescence with series current limiting: I ≈ (3.3V - 2.1V) / 220Ω ≈ 5.5 mA.',
    specifications: [
      { label: 'Package', value: '5mm Diffused Round Lens (Page 4)' },
      { label: 'Control Pin', value: 'GPIO 32 (D32, Active HIGH)' },
      { label: 'Current Limit', value: '220Ω resistor shown on Circuit Diagram' },
    ],
    pinConfiguration: [
      { pin: 'Anode (+)', connection: '220Ω Resistor -> ESP32 GPIO 32 / D32 (Green)', role: '3.3V drive' },
      { pin: 'Cathode (-)', connection: 'Common GND (Black)', role: 'Ground return' },
    ],
    whyUsed:
      'Provides instant room-distance confirmation even if a user glances away from the LCD.',
    communicationWithEsp32:
      'Direct digital GPIO (`digitalWrite(PIN_LED_GREEN, HIGH/LOW)`, Page 18).',
    practicalRole:
      'Signals valid scan recognition while the cloud HTTPS POST executes.',
    electricalConsiderations:
      'Always wire through its 220Ω resistor (`220R Both` in schematic) to prevent over-current on GPIO 32.',
    sourceNote: 'Report Pages 4, 6, 16, 18 & Left Side of Circuit Diagram.',
    diagramRegion: { left: 7, top: 31, width: 7, height: 18 },
  },
  {
    id: 'red-led',
    number: 7,
    name: '5mm High-Intensity Red Status LED',
    shortName: 'Red LED',
    protocol: 'Digital Output (Active HIGH)',
    voltage: '3.3V GPIO via 220Ω',
    gpioSummary: 'Anode (+): GPIO 33',
    introduction:
      'Diffused 5mm red LED (designator LED2, Report Page 4) serving as error, access-denied, and Captive Portal AP heartbeat indicator.',
    whatItDoes:
      'Pulses in a gentle heartbeat when the ESP32 enters Captive Portal AP mode (Page 5) and flashes 3 times on denied/banned cards or HTTP errors (Pages 6, 13).',
    howItWorks:
      'GPIO 33 (`PIN_LED_RED`) drives 3.3V through its 220Ω series resistor into the red LED anode and returns to Common GND.',
    workingPrinciple:
      'Forward-biased P-N diode limited by 220Ω series resistance (~6.4 mA @ 3.3V).',
    specifications: [
      { label: 'Package', value: '5mm Diffused Round Lens (Page 4)' },
      { label: 'Control Pin', value: 'GPIO 33 (D33, Active HIGH)' },
      { label: 'Current Limit', value: '220Ω resistor shown on Circuit Diagram' },
    ],
    pinConfiguration: [
      { pin: 'Anode (+)', connection: '220Ω Resistor -> ESP32 GPIO 33 / D33 (Red)', role: '3.3V drive' },
      { pin: 'Cathode (-)', connection: 'Common GND (Black)', role: 'Ground return' },
    ],
    whyUsed:
      'Separates fault/AP-mode diagnostics visually from valid green check-ins.',
    communicationWithEsp32:
      'Direct digital GPIO (`PIN_LED_RED` = 33, Page 16–17).',
    practicalRole:
      'Alerts operators to denied cards, malformed payloads, or Wi-Fi configuration AP mode.',
    electricalConsiderations:
      'Uses its own dedicated 220Ω series resistor.',
    sourceNote: 'Report Pages 4–6, 13, 16–17 & Left Side of Circuit Diagram.',
    diagramRegion: { left: 15, top: 31, width: 7, height: 18 },
  },
  {
    id: 'buzzer',
    number: 8,
    name: '5V Continuous Active Magnetic Buzzer (BZ1)',
    shortName: 'Active Buzzer',
    protocol: 'Digital Output (Active HIGH)',
    voltage: 'GPIO 25 Drive (3.3V Logic)',
    gpioSummary: 'Positive (+): GPIO 25',
    introduction:
      '12mm cylindrical active magnetic sounder (designator BZ1, Report Page 4) rated up to 85 dBA inside the enclosure’s internal acoustic waveguide (Pages 7, 9).',
    whatItDoes:
      'Produces a 30 ms chirp on TTP223 touch toggle (Page 6, 18), two crisp 70–80 ms confirmation beeps on card read (Pages 6, 18), and a longer warning tone on denied scans (Page 6).',
    howItWorks:
      'Internal oscillator generates the resonant tone whenever GPIO 25 (`PIN_BUZZER`) drives HIGH.',
    workingPrinciple:
      'Inductive magnetic coil transducer. Report Section 2.6 (Page 5) highlights routing its ground return along a dedicated low-impedance path to the USB filter junction to isolate back-EMF spikes away from the RC522.',
    specifications: [
      { label: 'Type', value: 'Active Magnetic Sounder, 12mm (Page 4)' },
      { label: 'Acoustic Output', value: '85 dBA via 0.8 mm waveguide (Page 2, 7, 9)' },
      { label: 'Control Pin', value: 'GPIO 25 (D25, Magenta wire)' },
    ],
    pinConfiguration: [
      { pin: 'Positive (+)', connection: 'ESP32 GPIO 25 / D25 (Magenta)', role: 'Active HIGH trigger' },
      { pin: 'Negative (-)', connection: 'Dedicated low-impedance GND return (Black)', role: 'Back-EMF isolated ground' },
    ],
    whyUsed:
      'Provides eyes-free confirmation during busy rush periods without needing PWM tone synthesis.',
    communicationWithEsp32:
      'Digital HIGH/LOW timing pulses in `loop()` (Page 18).',
    practicalRole:
      'Confirms mode switches and card scans instantaneously.',
    electricalConsiderations:
      'Back-EMF transient isolation via clean ground routing (Report Page 5, Section 2.6).',
    sourceNote: 'Report Pages 2, 4–7, 9, 16, 18 & Top-Left of Circuit Diagram.',
    diagramRegion: { left: 2, top: 3, width: 13, height: 21 },
  },
  {
    id: 'resistors',
    number: 9,
    name: '220-Ohm Current-Limiting Resistors (×2, "220R Both")',
    shortName: '220Ω Resistors',
    protocol: 'Passive Series Protection',
    voltage: '0.25W Rated',
    gpioSummary: 'Series with GPIO 32 & GPIO 33',
    introduction:
      'Two 220Ω axial resistors labeled "220R Both" directly on the Master Circuit Diagram (top-left above the Green and Red LEDs).',
    whatItDoes:
      'Caps current flowing out of ESP32 GPIO 32 and GPIO 33 into the Green and Red LEDs.',
    howItWorks:
      'Drops excess voltage across the resistor body per Ohm’s Law (V = I × R) to keep LED current around 5.5–6.4 mA.',
    workingPrinciple:
      'Resistive current limiting protecting both the LED junctions and ESP32 GPIO output transistors.',
    specifications: [
      { label: 'Value', value: '220 Ω ("220R Both" on schematic)' },
      { label: 'Quantity', value: '2 Units (1 per LED)' },
      { label: 'Audit Note', value: 'Present in Circuit Diagram; omitted from Page 4 BOM table' },
    ],
    pinConfiguration: [
      { pin: 'Lead 1', connection: 'GPIO 32 / GPIO 33', role: 'Input from MCU' },
      { pin: 'Lead 2', connection: 'Green / Red LED Anode (+)', role: 'Limited drive current' },
    ],
    whyUsed:
      'Mandatory protection against GPIO over-current burnout.',
    communicationWithEsp32:
      'Passive series element.',
    practicalRole:
      'Ensures safe, bright LED signaling during continuous shifts.',
    electricalConsiderations:
      'Never bypass these resistors with straight jumper wires.',
    sourceNote: 'Master Circuit Diagram ("220R Both"). Not listed as a row in Report Page 4 BOM table.',
    diagramRegion: { left: 13, top: 19, width: 10, height: 15 },
  },
  {
    id: 'power-supply',
    number: 10,
    name: '5V Power Rails, Decoupling Capacitor & Common Ground',
    shortName: 'Power & Decoupling Cap',
    protocol: '5V VBUS · 3.3V LDO · Star GND',
    voltage: '5.0V In → 3.3V Logic',
    gpioSummary: '3V3, VIN & Common GND + Cap',
    introduction:
      'USB 5V supply, onboard 3.3V LDO regulator, Star Common Ground bus, and electrolytic decoupling capacitor (bottom-right of Circuit Diagram; Principle 4 on Report Page 3).',
    whatItDoes:
      'Absorbs >350 mA peak Wi-Fi TX current spikes so the ESP32 never suffers brownout resets, while supplying clean 3.3V to RC522/TTP223 and 5V to the LCD.',
    howItWorks:
      'Electrolytic reservoir capacitance across the power rail damps sudden RF current transients, paired with a unified Star Ground reference topology (Report Page 3–4).',
    workingPrinciple:
      'Charge reservoir damping (`I = C · dV/dt`) stabilizes rail voltage during 2.4 GHz 802.11b/g/n TX bursts (up to 380 mA peak, Report Page 2).',
    specifications: [
      { label: 'Supply Input', value: '5.0V DC ± 5% via USB (Page 2)' },
      { label: 'Circuit Diagram Cap', value: '10 µF 50V Electrolytic across 3.3V & GND' },
      { label: 'PDF Report Cap', value: '100 µF 16V Low-ESR across 5V + 100 nF MLCC (Page 3–4)' },
      { label: 'Ground Topology', value: 'Star Common Ground across all modules (Page 4)' },
    ],
    pinConfiguration: [
      { pin: 'Cap (+) / 3.3V', connection: 'ESP32 3V3, RC522 3.3V, TTP223 VCC', role: 'Filtered 3.3V rail' },
      { pin: 'VIN (5V)', connection: '16x2 I2C LCD VCC', role: '5V rail' },
      { pin: 'Cap (-) / GND', connection: 'Common GND bus across all peripherals', role: '0V Star reference' },
    ],
    whyUsed:
      'Eliminates Wi-Fi brownout resets and SPI/I2C logic reference drift.',
    communicationWithEsp32:
      'Power distribution & noise damping.',
    practicalRole:
      'Keeps the terminal rock-steady across 24/7 unattended operation.',
    electricalConsiderations:
      'Observing polarity on electrolytic capacitors (+ to 3.3V/5V, - stripe to GND) is mandatory. Note the documented difference between 10 µF 50V (diagram) and 100 µF 16V (report).',
    sourceNote: 'Report Pages 2–5 & Bottom-Right of Circuit Diagram.',
    diagramRegion: { left: 91, top: 66, width: 7, height: 20 },
  },
];

export const CIRCUIT_GROUPS: CircuitGroup[] = [
  {
    id: 'A',
    title: 'A. RFID Reader Connections (RC522 ↔ ESP32)',
    componentName: 'RFID-RC522 (HW-126)',
    gpioConnections: ['SDA (SS) → D5 (GPIO 5)', 'SCK → D18 (GPIO 18)', 'MISO → D19 (GPIO 19)', 'MOSI → D23 (GPIO 23)', 'RST → D27 (GPIO 27)'],
    powerConnections: ['RC522 3.3V → ESP32 3V3 (Red wire + Decoupling Cap)', 'RC522 GND → Common GND (Black wire)'],
    signalConnections: ['Hardware VSPI bus (up to 10 MHz, traces < 80 mm per Page 3)', 'IRQ pin unconnected (20 Hz deterministic polling, Page 15)'],
    functionSummary: 'Reads 13.56 MHz MIFARE card UIDs over VSPI.',
    explanation:
      'Exact wire mapping verified visually on the right side of the Master Circuit Diagram and confirmed in Report Section 2.4 (Page 4).',
    wireColor: '#3B82F6',
    hotspot: { left: 75, top: 9, width: 22, height: 59 },
  },
  {
    id: 'B',
    title: 'B. LCD I2C Connections (16x2 PCF8574 ↔ ESP32)',
    componentName: '16x2 LCD + I2C Backpack',
    gpioConnections: ['SDA → D21 (GPIO 21, Blue wire)', 'SCL → D22 (GPIO 22, Magenta wire)'],
    powerConnections: ['LCD VCC → ESP32 VIN 5V (Orange wire)', 'LCD GND → Common GND (Black wire)'],
    signalConnections: ['100 kHz I2C bus @ Address 0x27 (Report Page 2, 4, 16)', '4.7 kΩ pull-ups to 3.3V recommended (Page 3)'],
    functionSummary: 'Displays real-time Check-In/Out prompts, IP address, and card confirmation.',
    explanation:
      'Matches the bottom-left I2C LCD wiring in the Master Circuit Diagram and Report Section 2.4 (Page 4).',
    wireColor: '#10B981',
    hotspot: { left: 2, top: 65, width: 35, height: 29 },
  },
  {
    id: 'C',
    title: 'C. TTP223 Touch Sensor Connections (HW-763)',
    componentName: 'TTP223 Capacitive Touch',
    gpioConnections: ['I/O (OUT) → D4 (GPIO 4, Magenta wire)'],
    powerConnections: ['VCC → ESP32 3V3 (Red wire)', 'GND → Common GND (Black wire)'],
    signalConnections: ['Active HIGH capacitive toggle pulse with software debounce'],
    functionSummary: 'Switches attendance direction between Check-In and Check-Out.',
    explanation:
      'Matches the red HW-763 breakout wiring on the Master Circuit Diagram and Report Section 2.4 (Page 4).',
    wireColor: '#8B5CF6',
    hotspot: { left: 22, top: 27, width: 10, height: 22 },
  },
  {
    id: 'D',
    title: 'D. Indicator LED Connections (with 220R Resistors)',
    componentName: 'Green & Red 5mm LEDs',
    gpioConnections: ['Green LED (+) via 220R → D32 (GPIO 32, Green wire)', 'Red LED (+) via 220R → D33 (GPIO 33, Red wire)'],
    powerConnections: ['Green LED (-) → Common GND', 'Red LED (-) → Common GND'],
    signalConnections: ['Active HIGH 3.3V digital output limited by two 220Ω resistors ("220R Both")'],
    functionSummary: 'Indicates authorized scans (Green) and denied/AP mode (Red).',
    explanation:
      'Both 220Ω series resistors are clearly visible as "220R Both" above the LEDs in the Master Circuit Diagram.',
    wireColor: '#22C55E',
    hotspot: { left: 7, top: 20, width: 16, height: 30 },
  },
  {
    id: 'E',
    title: 'E. Active Buzzer Connections (BZ1)',
    componentName: '5V Active Magnetic Buzzer',
    gpioConnections: ['Buzzer (+) → D25 (GPIO 25, Magenta wire)'],
    powerConnections: ['Buzzer (-) → Low-impedance Common GND return (Black wire)'],
    signalConnections: ['Active HIGH trigger pulses (30 ms mode chirp / dual 70 ms scan beeps)'],
    functionSummary: 'Provides crisp 85 dBA acoustic confirmation.',
    explanation:
      'Top-left buzzer on the Circuit Diagram connects (+) to D25 and (-) to the shared ground rail (isolated per Report Page 5 Section 2.6).',
    wireColor: '#D97706',
    hotspot: { left: 2, top: 3, width: 13, height: 21 },
  },
  {
    id: 'F',
    title: 'F. Power, Decoupling Capacitor & Common Ground',
    componentName: '3.3V / 5V Rails & Decoupling Cap',
    gpioConnections: ['ESP32 3V3 feeds RC522, TTP223 & Cap (+)', 'ESP32 VIN (5V) feeds LCD VCC'],
    powerConnections: ['10 µF 50V Cap across 3.3V & GND (Diagram) / 100 µF 16V (Report Page 3–4)', 'Star Common GND across all 6 subsystems'],
    signalConnections: ['Low-ESR transient damping during 380 mA Wi-Fi TX bursts'],
    functionSummary: 'Prevents brownout resets and stabilizes digital ground reference.',
    explanation:
      'Bottom-right capacitor in the Circuit Diagram connects across the 3.3V and GND lines near the RC522 header.',
    wireColor: '#94A3B8',
    hotspot: { left: 91, top: 66, width: 7, height: 20 },
  },
];

export const DIAGRAM_VS_REPORT_DISCREPANCIES: DiscrepancyItem[] = [
  {
    topic: 'Electrolytic Decoupling Capacitor Value & Rail',
    circuitDiagramValue: '1 × 10 µF 50V electrolytic capacitor wired across 3.3V and GND (bottom-right near RC522).',
    pdfReportValue: '2 × 100 µF 16V low-ESR electrolytic capacitors across 5V rail + 100 nF MLCC across 3.3V rail (Pages 3–4).',
    impactAndNote:
      'Both designs achieve transient decoupling, though 100 µF low-ESR + 100 nF MLCC provides greater 5V/3.3V surge headroom for 380 mA Wi-Fi bursts.',
  },
  {
    topic: '220-Ohm LED Resistors in BOM vs Schematic',
    circuitDiagramValue: 'Explicitly shows two 220Ω series resistors labeled "220R Both" on Green (D32) and Red (D33) LEDs.',
    pdfReportValue: 'Omitted from the 8-row Production BOM table on Page 4 (Items 1–8), though essential in real assembly.',
    impactAndNote:
      'The resistors shown in the schematic MUST be installed in physical hardware to protect GPIO 32 and GPIO 33.',
  },
  {
    topic: 'Touch Debounce Window Value',
    circuitDiagramValue: 'Hardware TTP223 HW-763 module connected to D4 (GPIO 4).',
    pdfReportValue: 'Page 1 lists "30ms Gesture Filter", Pages 2 & 6 state "50ms software debounce filter", and Page 16 C++ code sets TOUCH_DEBOUNCE_MS = 250.',
    impactAndNote:
      'The compiled firmware value (250 ms in Section 7.4) prevents rapid double-toggles when a finger rests briefly on the pad.',
  },
  {
    topic: 'LittleFS Offline Queue Filename',
    circuitDiagramValue: 'N/A (Internal ESP32 SPI Flash).',
    pdfReportValue: 'Page 6 (Section 3.6) mentions "/littlefs/offline_queue.json", whereas Page 19 (Section 7.7) calls LittleFS.open("/offline_queue.json", FILE_APPEND).',
    impactAndNote:
      'In Arduino-ESP32 LittleFS, /littlefs is the VFS mount prefix while LittleFS.open() expects the relative path "/offline_queue.json".',
  },
  {
    topic: 'Firmware Release Version vs Binary Filename',
    circuitDiagramValue: 'N/A.',
    pdfReportValue: 'Report Pages 1, 16, 17 document "Hardware v1.0 Production Release" / "Production Firmware v1.0" ("ATTENDANCE v1.0").',
    impactAndNote:
      'Distinct from the standalone binary filename RFID_Attendance_System_ESP32_v3.0.0.bin referenced in the project brief.',
  },
];

export const GPIO_PIN_TABLE: GpioPinRow[] = [
  { module: 'RFID RC522', modulePin: 'SDA / SS', esp32Gpio: 'GPIO 5 (D5)', busOrSignal: 'VSPI Chip Select', direction: 'Output', voltageLevel: '3.3V', notes: 'Active-LOW Slave Select (Dark Green wire)', sourceRef: 'Diagram & Report p.4, 16' },
  { module: 'RFID RC522', modulePin: 'SCK', esp32Gpio: 'GPIO 18 (D18)', busOrSignal: 'VSPI Clock', direction: 'Output', voltageLevel: '3.3V', notes: 'Hardware SPI clock up to 10 MHz (Grey wire)', sourceRef: 'Diagram & Report p.3–4, 17' },
  { module: 'RFID RC522', modulePin: 'MISO', esp32Gpio: 'GPIO 19 (D19)', busOrSignal: 'VSPI Data In', direction: 'Input', voltageLevel: '3.3V', notes: 'High-Z input from RC522 (Green wire)', sourceRef: 'Diagram & Report p.4, 17' },
  { module: 'RFID RC522', modulePin: 'MOSI', esp32Gpio: 'GPIO 23 (D23)', busOrSignal: 'VSPI Data Out', direction: 'Output', voltageLevel: '3.3V', notes: 'Commands to RC522 (Purple wire)', sourceRef: 'Diagram & Report p.4, 17' },
  { module: 'RFID RC522', modulePin: 'RST', esp32Gpio: 'GPIO 27 (D27)', busOrSignal: 'Digital Reset', direction: 'Output', voltageLevel: '3.3V', notes: 'Hardware reset/power-down (Orange wire)', sourceRef: 'Diagram & Report p.4, 16' },
  { module: 'RFID RC522', modulePin: '3.3V / GND', esp32Gpio: '3V3 / GND', busOrSignal: 'Power + Cap', direction: 'Power / Ground', voltageLevel: '3.3V DC', notes: '10 µF 50V cap across rails in diagram', sourceRef: 'Diagram & Report p.3–4' },
  { module: '16x2 I2C LCD', modulePin: 'SDA', esp32Gpio: 'GPIO 21 (D21)', busOrSignal: 'I2C Data', direction: 'Bidirectional', voltageLevel: '3.3V Pull-Up', notes: 'PCF8574 Address 0x27 (Blue wire)', sourceRef: 'Diagram & Report p.2–4, 17' },
  { module: '16x2 I2C LCD', modulePin: 'SCL', esp32Gpio: 'GPIO 22 (D22)', busOrSignal: 'I2C Clock', direction: 'Output', voltageLevel: '3.3V Pull-Up', notes: '100 kHz I2C clock (Magenta wire)', sourceRef: 'Diagram & Report p.4–5, 17' },
  { module: '16x2 I2C LCD', modulePin: 'VCC / GND', esp32Gpio: 'VIN (5V) / GND', busOrSignal: 'Power Rail', direction: 'Power / Ground', voltageLevel: '5.0V DC', notes: '5V supply from VIN (Orange wire)', sourceRef: 'Diagram & Report p.2–3' },
  { module: 'TTP223 Touch', modulePin: 'I/O (OUT)', esp32Gpio: 'GPIO 4 (D4)', busOrSignal: 'Digital Input', direction: 'Input', voltageLevel: '3.3V', notes: 'Active HIGH toggle pulse (Magenta wire)', sourceRef: 'Diagram & Report p.4, 16' },
  { module: 'Green LED', modulePin: 'Anode (+)', esp32Gpio: 'GPIO 32 (D32)', busOrSignal: 'Digital Output', direction: 'Output', voltageLevel: '3.3V via 220Ω', notes: 'Authorized scan indicator (Green wire)', sourceRef: 'Diagram & Report p.4, 16' },
  { module: 'Red LED', modulePin: 'Anode (+)', esp32Gpio: 'GPIO 33 (D33)', busOrSignal: 'Digital Output', direction: 'Output', voltageLevel: '3.3V via 220Ω', notes: 'Denied / AP mode heartbeat (Red wire)', sourceRef: 'Diagram & Report p.4–5, 16' },
  { module: 'Active Buzzer', modulePin: 'Positive (+)', esp32Gpio: 'GPIO 25 (D25)', busOrSignal: 'Digital Output', direction: 'Output', voltageLevel: '3.3V Drive', notes: '85 dBA active sounder (Magenta wire)', sourceRef: 'Diagram & Report p.4–5, 16' },
];

export const WORKING_STEPS: WorkingStep[] = [
  {
    step: 1,
    title: 'Power ON the System',
    simpleSummary: '5V DC enters via USB, powering the onboard 3.3V LDO regulator, decoupling capacitors, and Star Ground.',
    internalProcess: 'ROM bootloader initializes 240 MHz clock trees and FreeRTOS kernel; non-strapping GPIOs keep boot clean (Report p.5).',
    activeSubsystems: ['5V VBUS / 3.3V LDO', 'Decoupling Network'],
    lcdPreview: ['RFID SMART      ', 'ATTENDANCE v1.0 '],
    ledState: 'Idle',
    buzzerState: 'Silent',
    sourcePage: 'Report p.5, 17',
  },
  {
    step: 2,
    title: 'ESP32 Initializes All Hardware',
    simpleSummary: 'setup() configures GPIO directions, I2C LCD glyphs, SPI MFRC522 reader, LittleFS flash, and Wi-Fi.',
    internalProcess: 'Wire.begin(21,22), lcd.init(), SPI.begin(18,19,23,5), rfid.PCD_Init(), LittleFS.begin(true), WiFi.begin() (Report p.17).',
    activeSubsystems: ['I2C LCD (0x27)', 'VSPI RC522', 'LittleFS', 'Wi-Fi STA'],
    lcdPreview: ['Connecting Wi-Fi', '192.168.x.x     '],
    ledState: 'Blue Wi-Fi',
    buzzerState: 'Silent',
    sourcePage: 'Report p.5, 17',
  },
  {
    step: 3,
    title: 'RFID Reader Becomes Ready',
    simpleSummary: 'The RC522 emits its 13.56 MHz field and loop() polls touch inputs and card presence.',
    internalProcess: 'updateIdleDisplay() shows current mode; if Wi-Fi fails, Captive Portal AP (192.168.4.1) & Red heartbeat activate (p.5).',
    activeSubsystems: ['MFRC522 Antenna', 'TTP223 (GPIO 4)', '16x2 LCD'],
    lcdPreview: ['Mode: Check-In  ', 'Tap RFID Card.. '],
    ledState: 'Idle',
    buzzerState: 'Silent',
    sourcePage: 'Report p.5, 18',
  },
  {
    step: 4,
    title: 'Student Scans an RFID Card',
    simpleSummary: 'A passive 13.56 MHz card enters the 35–55 mm RF field through the 1.2 mm front enclosure pocket.',
    internalProcess: 'Tag LC coil harvests RF energy and responds to ISO/IEC 14443-A interrogation (Report p.6–7).',
    activeSubsystems: ['Passive RFID Tag', 'MFRC522 Coil'],
    lcdPreview: ['Mode: Check-In  ', 'Tag Detected... '],
    ledState: 'Idle',
    buzzerState: 'Silent',
    sourcePage: 'Report p.2, 6–7',
  },
  {
    step: 5,
    title: 'RC522 Reads the Card UID',
    simpleSummary: 'Anti-collision resolves the 4-byte or 7-byte Unique Identifier in ~22 ms over VSPI.',
    internalProcess: 'rfid.PICC_IsNewCardPresent() && rfid.PICC_ReadCardSerial() populates rfid.uid.uidByte[] (Report p.6, 18).',
    activeSubsystems: ['MFRC522', 'VSPI (G5/18/19/23)'],
    lcdPreview: ['Reading UID...  ', 'VSPI OK (22ms)  '],
    ledState: 'Idle',
    buzzerState: 'Silent',
    sourcePage: 'Report p.6, 18',
  },
  {
    step: 6,
    title: 'ESP32 Processes the UID',
    simpleSummary: 'Firmware formats the raw UID bytes into an uppercase space-separated hexadecimal string.',
    internalProcess: 'Loop builds cardUID (e.g. "5A C2 89 1F"), converts toUpperCase(), and trims whitespace (Report p.18).',
    activeSubsystems: ['ESP32 CPU'],
    lcdPreview: ['Card:5A C2 89 1F', 'Formatting UID  '],
    ledState: 'Idle',
    buzzerState: 'Silent',
    sourcePage: 'Report p.18',
  },
  {
    step: 7,
    title: 'System Determines Attendance Direction',
    simpleSummary: 'Reads isCheckInMode toggled by the TTP223 capacitive touch sensor on GPIO 4.',
    internalProcess: 'String dirStr = isCheckInMode ? "Check-In" : "Check-Out" after debounced touch checks (Report p.6, 18).',
    activeSubsystems: ['TTP223 State (GPIO 4)'],
    lcdPreview: ['Card:5A C2 89 1F', 'Check-In        '],
    ledState: 'Idle',
    buzzerState: 'Silent',
    sourcePage: 'Report p.6, 18',
  },
  {
    step: 8,
    title: 'Attendance Information Is Processed',
    simpleSummary: 'Increments scan counters and serializes the JSON payload with UID, direction, and terminal ID.',
    internalProcess: 'StaticJsonDocument<256> packages {"uid", "direction", "terminal_id": "ESP32-ATTEND-01"} (Report p.19).',
    activeSubsystems: ['ArduinoJson', 'Scan Counters'],
    lcdPreview: ['Card:5A C2 89 1F', 'Check-In Logging'],
    ledState: 'Idle',
    buzzerState: 'Silent',
    sourcePage: 'Report p.18–19',
  },
  {
    step: 9,
    title: 'LCD Displays Immediate Status',
    simpleSummary: '16x2 I2C LCD prints the scanned UID and "Check-In Logging..." before cloud upload finishes.',
    internalProcess: 'lcd.clear(); lcd.print("Card:" + cardUID.substring(0,10)); lcd.print(dirStr + " Logging...") (Report p.18).',
    activeSubsystems: ['16x2 I2C LCD (0x27)'],
    lcdPreview: ['Card:5A C2 89 1F', 'Check-In Logging'],
    ledState: 'Green',
    buzzerState: 'Active',
    sourcePage: 'Report p.6, 18',
  },
  {
    step: 10,
    title: 'LEDs & Buzzer Provide Feedback',
    simpleSummary: 'Green LED illuminates while the active buzzer sounds two crisp 70 ms confirmation beeps.',
    internalProcess: 'PIN_LED_GREEN HIGH; two 70ms HIGH pulses separated by 40ms pause on PIN_BUZZER (GPIO 25) (Report p.18).',
    activeSubsystems: ['Green LED (G32)', 'Buzzer (G25)'],
    lcdPreview: ['Card:5A C2 89 1F', 'Check-In Logging'],
    ledState: 'Green',
    buzzerState: '2 × 70ms Beeps',
    sourcePage: 'Report p.6, 18',
  },
  {
    step: 11,
    title: 'Attendance Transmitted via Wi-Fi',
    simpleSummary: 'HTTPS POST transmits JSON to Google Apps Script; if offline or error, saves to LittleFS.',
    internalProcess: 'HTTPClient follows 302 redirects (timeout 6000 ms). On failure or disconnect, queueOfflineRecord() writes /offline_queue.json (p.19).',
    activeSubsystems: ['WiFiClientSecure', 'HTTPClient', 'LittleFS'],
    lcdPreview: ['SK Raihan       ', 'Check-In OK     '],
    ledState: 'Green',
    buzzerState: 'Silent',
    sourcePage: 'Report p.6, 13, 19',
  },
  {
    step: 12,
    title: 'Google Apps Script & Sheets Store Record',
    simpleSummary: 'Code.gs acquires LockService script lock, resolves student name/roll, and appends to Attendance_Logs.',
    internalProcess: 'lock.waitLock(10000), looks up Card_UID in Student_List, appends 9-column row, flushes sheet, returns JSON name (Report p.14).',
    activeSubsystems: ['Google Apps Script', 'Google Sheets'],
    lcdPreview: ['SK Raihan       ', 'Check-In OK     '],
    ledState: 'Idle',
    buzzerState: 'Silent',
    sourcePage: 'Report p.12–14',
  },
];

export const SOFTWARE_TECH_STACK = [
  {
    name: 'Arduino Framework + FreeRTOS (ESP32)',
    category: 'Dual-Core Runtime (Page 1, 15)',
    whatItDoes: 'Runs hardware abstractions over ESP-IDF FreeRTOS, enabling Core 1 real-time I/O and Core 0 networking separation.',
    whyRequired: 'Prevents 380–850 ms HTTPS TLS handshakes from stalling card detection.',
  },
  {
    name: 'Embedded C++',
    category: 'Firmware Language (Pages 16–19)',
    whatItDoes: 'Implements pin definitions, byte-to-hex UID formatting, debounce timing, and JSON payload construction.',
    whyRequired: 'Compiles natively to Xtensa LX6 machine instructions inside 4 MB SPI flash.',
  },
  {
    name: 'WiFi.h & WiFiClientSecure.h',
    category: 'Networking & TLS (Pages 16–19)',
    whatItDoes: 'Manages Station (STA) Wi-Fi association (12.5 s timeout in setup) and encrypted TLS sockets for Google.',
    whyRequired: 'Google Apps Script Web Apps enforce HTTPS transport.',
  },
  {
    name: 'SPI.h & MFRC522.h',
    category: '13.56 MHz RFID Driver (Pages 16–18)',
    whatItDoes: 'Configures VSPI (18, 19, 23, 5) and reads ISO 14443-A UIDs via PICC_IsNewCardPresent() and PICC_ReadCardSerial().',
    whyRequired: 'Handles low-level MFRC522 FIFO registers and card halt/crypto cleanup.',
  },
  {
    name: 'Wire.h & LiquidCrystal_I2C.h',
    category: 'I2C Display Driver (Pages 16–18)',
    whatItDoes: 'Runs 100 kHz I2C on GPIO 21/22 to drive the 16x2 LCD at 0x27 with custom 5x8 Wi-Fi, Check, and Arrow glyphs.',
    whyRequired: 'Minimizes pin count while showing clear multi-line status at the kiosk.',
  },
  {
    name: 'LittleFS.h',
    category: 'Wear-Leveled Flash FS (Pages 11, 17, 19)',
    whatItDoes: 'Mounts internal SPI flash (1,472 KB partition, Page 11) to store gzipped web UI assets and /offline_queue.json.',
    whyRequired: 'Preserves attendance records across Wi-Fi outages and power loss without wearing out flash.',
  },
  {
    name: 'HTTPClient.h & ArduinoJson.h',
    category: 'REST & Cloud Payload (Pages 16, 19)',
    whatItDoes: 'Serializes StaticJsonDocument<256> payloads, sets Content-Type: application/json, and follows HTTP 302 redirects.',
    whyRequired: 'Google Apps Script returns a 302 Location redirect to script.googleusercontent.com (Page 13).',
  },
  {
    name: 'WebServer.h (Embedded HTTP Port 80)',
    category: 'Local Dashboard Host (Pages 10–11, 16)',
    whatItDoes: 'Serves gzipped UI assets and REST endpoints (/api/status, /api/logs, /api/enroll, /api/clear, /api/config).',
    whyRequired: 'Supports standalone browser administration over local Wi-Fi.',
  },
  {
    name: 'Google Apps Script (Code.gs)',
    category: 'Serverless Cloud Engine (Pages 12–14)',
    whatItDoes: 'Provides doGet() health check and LockService-synchronized doPost() appending rows to Attendance_Logs.',
    whyRequired: 'Connects ESP32 directly to Google Sheets with zero monthly hosting fees.',
  },
];

export const FIRMWARE_SECTIONS: FirmwareSection[] = [
  {
    id: 'A',
    title: 'A. Header Files and Libraries',
    provenance: 'Verbatim from PDF Report',
    provenanceDetail: 'Exact lines from Report Section 7.4 (Page 16).',
    simpleExplanation:
      'Imports the 10 built-in and peripheral libraries that allow the ESP32 to use Wi-Fi, HTTPS, SPI RFID reading, I2C LCD output, LittleFS flash storage, JSON formatting, and the local web server.',
    technicalExplanation:
      'Loads networking/TLS headers (WiFi.h, HTTPClient.h, WiFiClientSecure.h), hardware bus drivers (SPI.h, MFRC522.h, Wire.h, LiquidCrystal_I2C.h), flash filesystem (LittleFS.h), JSON parser (ArduinoJson.h), and HTTP server (WebServer.h).',
    roleInProject: 'Provides all driver and protocol symbols required across setup(), loop(), and logAttendance().',
    inputsOutputs: { inputs: 'ESP32 Arduino core & library headers', outputs: 'Hardware/network class definitions' },
    concepts: ['Preprocessor #include', 'Driver Abstraction', 'TLS & JSON Libraries'],
    keyFunctions: [
      { name: 'MFRC522.h + SPI.h', signature: 'VSPI RFID', description: 'Controls 13.56 MHz card interrogation.' },
      { name: 'LiquidCrystal_I2C.h + Wire.h', signature: 'I2C Display', description: 'Drives 16x2 LCD at address 0x27.' },
      { name: 'WiFiClientSecure.h + HTTPClient.h', signature: 'HTTPS POST', description: 'Handles TLS + HTTP 302 redirects to Google.' },
      { name: 'LittleFS.h + ArduinoJson.h', signature: 'Offline + JSON', description: 'Flash queue persistence & JSON serialization.' },
    ],
    codeTitle: 'Report Page 16 (Section 7.4) — Header Files',
    codeExcerpt: `#include <WiFi.h>
#include <HTTPClient.h>
#include <WiFiClientSecure.h>
#include <SPI.h>
#include <MFRC522.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <LittleFS.h>
#include <ArduinoJson.h>
#include <WebServer.h>`,
    lineExplanations: [
      { lineNumber: 1, explanation: 'Wi-Fi Station & Access Point driver for ESP32.' },
      { lineNumber: 2, explanation: 'HTTP client supporting POST requests and 302 redirect following.' },
      { lineNumber: 3, explanation: 'TLS encrypted TCP client for HTTPS communication.' },
      { lineNumber: 4, explanation: 'Hardware SPI bus library (VSPI).' },
      { lineNumber: 5, explanation: 'MFRC522 13.56 MHz RFID card reader library.' },
      { lineNumber: 6, explanation: 'Two-wire I2C bus library.' },
      { lineNumber: 7, explanation: 'PCF8574 I2C backpack driver for 16x2 LCD.' },
      { lineNumber: 8, explanation: 'Wear-leveled SPI flash filesystem for offline queuing.' },
      { lineNumber: 9, explanation: 'ArduinoJson library for StaticJsonDocument<256>.' },
      { lineNumber: 10, explanation: 'Embedded HTTP server for local web dashboard.' },
    ],
    simpleExample: 'Think of #include lines like importing drivers before plugging peripherals into a PC.',
  },
  {
    id: 'B',
    title: 'B. GPIO Pin Definitions',
    provenance: 'Verbatim from PDF Report',
    provenanceDetail: 'Exact #define macros from Report Section 7.4 (Page 16).',
    simpleExplanation:
      'Maps meaningful hardware names (like PIN_SS_RFID or PIN_TOUCH_BTN) to the safe non-strapping GPIO numbers wired in the circuit diagram.',
    technicalExplanation:
      'Defines compile-time constants matching Report Section 2.4 (Page 4) and Section 2.5 (Page 5), avoiding boot-strapping pins GPIO 0, 2, 12, and 15.',
    roleInProject: 'Ensures firmware signals match the physical Master Circuit Diagram 1:1.',
    inputsOutputs: { inputs: 'Circuit wiring pin assignments', outputs: 'Zero-RAM preprocessor constants' },
    concepts: ['#define Macros', 'Non-Strapping GPIOs', 'Hardware Pin Mapping'],
    keyFunctions: [
      { name: 'PIN_SS_RFID / PIN_RST_RFID', signature: 'GPIO 5 / GPIO 27', description: 'RC522 Slave Select & Reset.' },
      { name: 'PIN_TOUCH_BTN', signature: 'GPIO 4', description: 'TTP223 Active HIGH input.' },
      { name: 'PIN_LED_GREEN / PIN_LED_RED / PIN_BUZZER', signature: 'GPIO 32 / 33 / 25', description: 'Audio-visual status outputs.' },
    ],
    codeTitle: 'Report Page 16 (Section 7.4) — Pin Assignments',
    codeExcerpt: `// Hardware Pin Assignments (Strictly non-strapping pins)
#define PIN_SS_RFID     5   // VSPI Slave Select
#define PIN_RST_RFID    27  // MFRC522 Reset
#define PIN_TOUCH_BTN   4   // TTP223 Active HIGH
#define PIN_LED_GREEN   32  // Success Indicator
#define PIN_LED_RED     33  // Denied / AP Mode
#define PIN_BUZZER      25  // Active Magnetic Buzzer`,
    lineExplanations: [
      { lineNumber: 2, explanation: 'RC522 SDA/SS line wired to GPIO 5 (D5).' },
      { lineNumber: 3, explanation: 'RC522 RST line wired to GPIO 27 (D27).' },
      { lineNumber: 4, explanation: 'TTP223 I/O touch output wired to GPIO 4 (D4).' },
      { lineNumber: 5, explanation: 'Green LED anode (via 220Ω resistor) wired to GPIO 32 (D32).' },
      { lineNumber: 6, explanation: 'Red LED anode (via 220Ω resistor) wired to GPIO 33 (D33).' },
      { lineNumber: 7, explanation: 'Active buzzer positive (+) wired to GPIO 25 (D25).' },
    ],
    simpleExample: 'Gives clear names to pin numbers so code stays readable and matches the wiring table.',
  },
  {
    id: 'C',
    title: 'C. Global Variables, Custom Glyphs & Objects',
    provenance: 'Verbatim from PDF Report',
    provenanceDetail: 'Exact code from Report Section 7.4 (Page 16). Example Wi-Fi password redacted per security policy.',
    simpleExplanation:
      'Creates the software objects for the RFID reader, LCD, and web server, defines custom 5x8 pixel icons, and tracks Check-In/Out mode and daily scan counters.',
    technicalExplanation:
      'Instantiates MFRC522, LiquidCrystal_I2C(0x27, 16, 2), and WebServer(80), allocates three 8-byte custom character bitmaps, tracks TOUCH_DEBOUNCE_MS = 250, and defines AttendanceRecord struct.',
    roleInProject: 'Holds shared terminal state, metrics, and peripheral handles across setup() and loop().',
    inputsOutputs: { inputs: 'Pin macros & config strings', outputs: 'Global objects & counters' },
    concepts: ['Object Instantiation', 'Custom 5x8 LCD Bitmaps', 'Debounce Constants'],
    keyFunctions: [
      { name: 'rfid', signature: 'MFRC522(5, 27)', description: 'RFID transceiver handle.' },
      { name: 'lcd', signature: 'LiquidCrystal_I2C(0x27, 16, 2)', description: '16x2 I2C LCD handle.' },
      { name: 'server', signature: 'WebServer(80)', description: 'HTTP server on port 80.' },
    ],
    codeTitle: 'Report Page 16 (Section 7.4) — Globals & Objects (Credentials Masked)',
    codeExcerpt: `// Custom 5x8 Bitmaps for 16x2 LCD UI
const byte glyphWiFi[8]  = {0x00, 0x0E, 0x11, 0x04, 0x0A, 0x00, 0x04, 0x00};
const byte glyphCheck[8] = {0x00, 0x01, 0x03, 0x16, 0x1C, 0x08, 0x00, 0x00};
const byte glyphArrow[8] = {0x00, 0x04, 0x0E, 0x15, 0x04, 0x04, 0x04, 0x00};

// Peripheral Instances
MFRC522 rfid(PIN_SS_RFID, PIN_RST_RFID);
LiquidCrystal_I2C lcd(0x27, 16, 2);
WebServer server(80);

// System State Tracking
bool isCheckInMode = true;
unsigned long lastTouchTime = 0;
const unsigned long TOUCH_DEBOUNCE_MS = 250;
int totalScansToday = 0;
int totalCheckIns = 0;
int totalCheckOuts = 0;

// Network Configuration (Placeholder secrets redacted in public docs)
const char* WIFI_SSID = "<YOUR_WIFI_SSID>";
const char* WIFI_PASS = "<REDACTED_WIFI_PASSWORD>";
const char* GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/<SCRIPT_ID>/exec";`,
    lineExplanations: [
      { lineNumber: 2, explanation: '5x8 pixel matrix bitmap for custom Wi-Fi icon on LCD.' },
      { lineNumber: 3, explanation: '5x8 pixel matrix bitmap for Checkmark icon on LCD.' },
      { lineNumber: 4, explanation: '5x8 pixel matrix bitmap for Directional Arrow icon on LCD.' },
      { lineNumber: 7, explanation: 'Constructs MFRC522 driver with SS=5 and RST=27.' },
      { lineNumber: 8, explanation: 'Constructs 16x2 LCD at I2C address 0x27.' },
      { lineNumber: 9, explanation: 'Constructs embedded HTTP WebServer on port 80.' },
      { lineNumber: 12, explanation: 'Default mode starts in Check-In (true).' },
      { lineNumber: 14, explanation: '250 ms debounce cooldown preventing double-toggles.' },
      { lineNumber: 15, explanation: 'Tracks daily total scans, Check-Ins, and Check-Outs.' },
      { lineNumber: 21, explanation: 'Credentials masked here; configured securely in firmware/portal.' },
    ],
    simpleExample: 'Sets up the screen icons, mode switch memory, and counters before startup begins.',
  },
  {
    id: 'D',
    title: 'D. setup() Function',
    provenance: 'Verbatim from PDF Report',
    provenanceDetail: 'Exact code from Report Section 7.5 (Page 17). Note: updateIdleDisplay() is called at line 52, though its body is not printed in the PDF.',
    simpleExplanation:
      'Runs once on boot to initialize serial debugging, GPIO pins, the LCD screen with custom glyphs, the SPI RFID reader, LittleFS storage, and Wi-Fi.',
    technicalExplanation:
      'Sets GPIO 4 as INPUT and GPIOs 32/33/25 LOW; starts Wire(21,22) and loads custom LCD glyphs; prints "RFID SMART / ATTENDANCE v1.0"; starts SPI(18,19,23,5) + rfid.PCD_Init(); mounts LittleFS; attempts Wi-Fi STA for up to 25 × 500 ms (12.5s) before falling back to "Offline Ready".',
    roleInProject: 'Brings every hardware bus and filesystem online cleanly.',
    inputsOutputs: { inputs: 'Power-on reset', outputs: 'Initialized peripherals & Wi-Fi / Offline Ready status' },
    concepts: ['Bus Pin Assignment', 'Custom LCD Characters', 'Station Timeout Fallback'],
    keyFunctions: [
      { name: 'Wire.begin(21, 22)', signature: 'I2C Init', description: 'Binds SDA=21 and SCL=22 explicitly.' },
      { name: 'SPI.begin(18, 19, 23, PIN_SS_RFID)', signature: 'VSPI Init', description: 'Binds SCK=18, MISO=19, MOSI=23, SS=5.' },
      { name: 'LittleFS.begin(true)', signature: 'Flash Mount', description: 'Mounts flash storage, formatting if uninitialized.' },
    ],
    codeTitle: 'Report Page 17 (Section 7.5) — void setup()',
    codeExcerpt: `void setup() {
  Serial.begin(115200);

  pinMode(PIN_TOUCH_BTN, INPUT);
  pinMode(PIN_LED_GREEN, OUTPUT);
  pinMode(PIN_LED_RED, OUTPUT);
  pinMode(PIN_BUZZER, OUTPUT);
  digitalWrite(PIN_LED_GREEN, LOW);
  digitalWrite(PIN_LED_RED, LOW);
  digitalWrite(PIN_BUZZER, LOW);

  Wire.begin(21, 22);
  lcd.init();
  lcd.backlight();
  lcd.createChar(0, glyphWiFi);
  lcd.createChar(1, glyphCheck);
  lcd.createChar(2, glyphArrow);

  lcd.setCursor(0, 0);
  lcd.print("RFID SMART");
  lcd.setCursor(0, 1);
  lcd.print("ATTENDANCE v1.0");
  delay(1500);

  SPI.begin(18, 19, 23, PIN_SS_RFID);
  rfid.PCD_Init();
  delay(50);

  if (!LittleFS.begin(true)) {
    Serial.println("LittleFS Mount Failed!");
  }

  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Connecting Wi-Fi");
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASS);

  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 25) {
    delay(500);
    Serial.print(".");
    attempts++;
  }

  if (WiFi.status() == WL_CONNECTED) {
    lcd.setCursor(0, 1);
    lcd.print(WiFi.localIP().toString());
  } else {
    lcd.setCursor(0, 1);
    lcd.print("Offline Ready");
  }
  delay(1200);
  updateIdleDisplay(); // Helper body omitted from PDF listing
}`,
    lineExplanations: [
      { lineNumber: 2, explanation: 'Starts 115,200 baud UART serial diagnostics.' },
      { lineNumber: 4, explanation: 'Configures GPIO 4 as digital input for TTP223.' },
      { lineNumber: 8, explanation: 'Ensures LEDs and buzzer start strictly OFF (LOW).' },
      { lineNumber: 12, explanation: 'Initializes I2C on GPIO 21 (SDA) and GPIO 22 (SCL).' },
      { lineNumber: 15, explanation: 'Loads custom 5x8 glyphs into LCD CGRAM slots 0, 1, and 2.' },
      { lineNumber: 20, explanation: 'Displays startup banner "RFID SMART / ATTENDANCE v1.0".' },
      { lineNumber: 25, explanation: 'Initializes hardware VSPI pins and MFRC522 transceiver.' },
      { lineNumber: 29, explanation: 'Mounts LittleFS flash partition.' },
      { lineNumber: 39, explanation: 'Waits up to 25 attempts × 500 ms (12.5 seconds) for Wi-Fi connection.' },
      { lineNumber: 46, explanation: 'Shows assigned local IP address on LCD line 2 if connected.' },
      { lineNumber: 49, explanation: 'Displays "Offline Ready" if Wi-Fi is unreachable so scanning still works.' },
      { lineNumber: 53, explanation: 'Calls updateIdleDisplay() (defined outside Pages 16–19 excerpt).' },
    ],
    simpleExample: 'Like booting a smart terminal: checks screen, card reader, disk, and Wi-Fi, then shows its IP or "Offline Ready".',
  },
  {
    id: 'E',
    title: 'E. loop() Function',
    provenance: 'Verbatim from PDF Report',
    provenanceDetail: 'Exact code from Report Section 7.6 (Page 18). Note: Report Page 15 describes FreeRTOS tasks, while Page 18 prints a super-loop.',
    simpleExplanation:
      'Continuously checks for touch mode toggles, polls for RFID cards, formats the UID, plays two confirmation beeps, and dispatches the attendance event.',
    technicalExplanation:
      'Executes five sequential steps: (1) debounced TTP223 polling, (2) MFRC522 presence/serial guard, (3) UID hex formatting, (4) LCD + Green LED + dual 70 ms buzzer annunciation, and (5) logAttendance() + PICC halt/crypto stop.',
    roleInProject: 'Drives the complete local scan-to-cloud attendance cycle.',
    inputsOutputs: { inputs: 'GPIO 4 touch & RC522 RF taps', outputs: 'Local UI feedback + logAttendance() call' },
    concepts: ['Super-Loop Polling', 'Early Return Guard', 'PICC Crypto Cleanup'],
    keyFunctions: [
      { name: 'rfid.PICC_IsNewCardPresent()', signature: 'bool', description: 'Checks RF field for a card.' },
      { name: 'rfid.PICC_ReadCardSerial()', signature: 'bool', description: 'Reads UID bytes via VSPI.' },
      { name: 'logAttendance(cardUID, dirStr)', signature: 'void', description: 'Dispatches HTTPS POST or LittleFS fallback.' },
    ],
    codeTitle: 'Report Page 18 (Section 7.6) — void loop()',
    codeExcerpt: `void loop() {
  // 1. Capacitive Touch Direction Toggle
  if (digitalRead(PIN_TOUCH_BTN) == HIGH) {
    if (millis() - lastTouchTime > TOUCH_DEBOUNCE_MS) {
      isCheckInMode = !isCheckInMode;
      lastTouchTime = millis();
      digitalWrite(PIN_BUZZER, HIGH);
      delay(30);
      digitalWrite(PIN_BUZZER, LOW);
      updateIdleDisplay();
    }
  }

  // 2. RFID Tag Detection & UID Reading
  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) {
    return;
  }

  // 3. Format UID Byte Stream to Hex String
  String cardUID = "";
  for (byte i = 0; i < rfid.uid.size; i++) {
    cardUID += String(rfid.uid.uidByte[i] < 0x10 ? " 0" : " ");
    cardUID += String(rfid.uid.uidByte[i], HEX);
  }
  cardUID.toUpperCase();
  cardUID.trim();

  // 4. Immediate Local Annunciation Feedback
  String dirStr = isCheckInMode ? "Check-In" : "Check-Out";
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Card:" + cardUID.substring(0, 10));
  lcd.setCursor(0, 1);
  lcd.print(dirStr + " Logging...");

  digitalWrite(PIN_LED_GREEN, HIGH);
  digitalWrite(PIN_BUZZER, HIGH);
  delay(70);
  digitalWrite(PIN_BUZZER, LOW);
  delay(40);
  digitalWrite(PIN_BUZZER, HIGH);
  delay(70);
  digitalWrite(PIN_BUZZER, LOW);

  // 5. Dispatch Cloud HTTPS Transaction
  logAttendance(cardUID, dirStr);

  digitalWrite(PIN_LED_GREEN, LOW);
  rfid.PICC_HaltA();
  rfid.PCD_StopCrypto1();
  delay(800);
  updateIdleDisplay();
}`,
    lineExplanations: [
      { lineNumber: 3, explanation: 'Reads GPIO 4 for Active HIGH touch input from TTP223.' },
      { lineNumber: 4, explanation: 'Applies 250 ms software debounce guard using millis().' },
      { lineNumber: 7, explanation: 'Emits a brief 30 ms chirp confirming direction change.' },
      { lineNumber: 15, explanation: 'Returns early if no new card is present or serial read fails.' },
      { lineNumber: 20, explanation: 'Converts each UID byte into uppercase space-separated hex (e.g., "5A C2 89 1F").' },
      { lineNumber: 30, explanation: 'Immediately prints Card UID and "Check-In/Out Logging..." on LCD.' },
      { lineNumber: 36, explanation: 'Turns Green LED ON and triggers two crisp 70 ms confirmation beeps.' },
      { lineNumber: 46, explanation: 'Calls logAttendance() to POST to Google Sheets or queue in LittleFS.' },
      { lineNumber: 49, explanation: 'Halts PICC card and stops MFRC522 crypto before 800 ms cooldown.' },
    ],
    simpleExample: 'Watch for touch button -> Watch for card -> Beep & show ID -> Send to Google Sheets.',
  },
  {
    id: 'F',
    title: 'F. Touch Sensor Detection & Debounce',
    provenance: 'Verbatim from PDF Report',
    provenanceDetail: 'Extracted from Report Section 7.6 (Page 18) & Section 3.3 (Page 6).',
    simpleExplanation:
      'Checks if GPIO 4 is HIGH, waits until 250 ms have passed since the last flip, toggles Check-In/Check-Out, chirps for 30 ms, and refreshes the LCD.',
    technicalExplanation:
      'Uses non-blocking millis() arithmetic against TOUCH_DEBOUNCE_MS = 250 (Page 16). Note: Report Page 1 cites 30 ms and Pages 2/6 cite 50 ms, while the printed C++ source sets 250 ms.',
    roleInProject: 'Prevents unintentional mode flipping while keeping tactile switching crisp.',
    inputsOutputs: { inputs: 'digitalRead(PIN_TOUCH_BTN)', outputs: 'Flipped isCheckInMode + 30ms chirp' },
    concepts: ['millis() Non-Blocking Debounce', 'Active HIGH Sensing'],
    keyFunctions: [
      { name: 'digitalRead(PIN_TOUCH_BTN)', signature: 'GPIO 4', description: 'Reads TTP223 I/O state.' },
      { name: 'millis() - lastTouchTime', signature: 'unsigned long', description: 'Enforces 250 ms cooldown.' },
    ],
    codeTitle: 'Report Page 18 — Capacitive Touch Toggle Block',
    codeExcerpt: `if (digitalRead(PIN_TOUCH_BTN) == HIGH) {
  if (millis() - lastTouchTime > TOUCH_DEBOUNCE_MS) {
    isCheckInMode = !isCheckInMode;
    lastTouchTime = millis();
    digitalWrite(PIN_BUZZER, HIGH);
    delay(30);
    digitalWrite(PIN_BUZZER, LOW);
    updateIdleDisplay();
  }
}`,
    lineExplanations: [
      { lineNumber: 1, explanation: 'Detects Active HIGH output on GPIO 4.' },
      { lineNumber: 2, explanation: 'Ensures 250 ms elapsed since previous valid touch.' },
      { lineNumber: 3, explanation: 'Toggles boolean state between Check-In and Check-Out.' },
      { lineNumber: 5, explanation: 'Sounds a crisp 30 ms confirmation chirp on GPIO 25.' },
    ],
    simpleExample: 'Stops one finger touch from flipping Check-In/Check-Out back and forth rapidly.',
  },
  {
    id: 'G',
    title: 'G. RFID Card Detection & UID Formatting',
    provenance: 'Verbatim from PDF Report',
    provenanceDetail: 'Exact byte-to-hex loop from Report Section 7.6 (Page 18).',
    simpleExplanation:
      'Checks for a nearby card, reads its raw ID bytes over SPI, pads single digits with a leading zero, and formats them into uppercase hex like "5A C2 89 1F".',
    technicalExplanation:
      'Uses `rfid.uid.uidByte[i] < 0x10 ? " 0" : " "` so every byte formats as two hex characters separated by spaces, matching Google Sheets `Student_List` Column A.',
    roleInProject: 'Produces normalized UID keys matching the cloud Student_List directory.',
    inputsOutputs: { inputs: 'rfid.uid.uidByte[]', outputs: 'Space-separated uppercase HEX String' },
    concepts: ['Zero-Padded Hex Formatting', 'String Normalization'],
    keyFunctions: [
      { name: 'PICC_IsNewCardPresent() / PICC_ReadCardSerial()', signature: 'MFRC522', description: 'Detects and reads card UID.' },
      { name: 'PICC_HaltA() / PCD_StopCrypto1()', signature: 'Cleanup', description: 'Ends tag session cleanly.' },
    ],
    codeTitle: 'Report Page 18 — UID Hex Formatter',
    codeExcerpt: `String cardUID = "";
for (byte i = 0; i < rfid.uid.size; i++) {
  cardUID += String(rfid.uid.uidByte[i] < 0x10 ? " 0" : " ");
  cardUID += String(rfid.uid.uidByte[i], HEX);
}
cardUID.toUpperCase();
cardUID.trim();`,
    lineExplanations: [
      { lineNumber: 2, explanation: 'Loops over all 4 or 7 bytes of the detected UID.' },
      { lineNumber: 3, explanation: 'Adds leading zero if byte value is less than 16 (0x10).' },
      { lineNumber: 4, explanation: 'Converts numeric byte to base-16 hexadecimal text.' },
      { lineNumber: 6, explanation: 'Converts hex letters a–f to uppercase and trims leading space.' },
    ],
    simpleExample: 'Turns raw card bytes into "5A C2 89 1F" matching Google Sheets.',
  },
  {
    id: 'H',
    title: 'H. Attendance Processing & Counters',
    provenance: 'Verbatim from PDF Report',
    provenanceDetail: 'Exact logic from Report Section 7.7 (Page 19).',
    simpleExplanation:
      'Counts daily scans, Check-Ins, and Check-Outs, and packs the card UID, direction, and terminal ID into a 256-byte JSON document.',
    technicalExplanation:
      'Updates `totalScansToday`, `totalCheckIns`, `totalCheckOuts`, and serializes `StaticJsonDocument<256>` with `"uid"`, `"direction"`, and `"terminal_id": "ESP32-ATTEND-01"`.',
    roleInProject: 'Prepares structured telemetry and cloud payload for every tap.',
    inputsOutputs: { inputs: 'uid + direction', outputs: 'Serialized JSON string requestBody' },
    concepts: ['StaticJsonDocument<256>', 'JSON Serialization'],
    keyFunctions: [
      { name: 'serializeJson(doc, requestBody)', signature: 'ArduinoJson', description: 'Encodes JSON payload string.' },
    ],
    codeTitle: 'Report Page 19 — JSON Payload Construction',
    codeExcerpt: `totalScansToday++;
if (direction == "Check-In") totalCheckIns++;
else totalCheckOuts++;

StaticJsonDocument<256> doc;
doc["uid"] = uid;
doc["direction"] = direction;
doc["terminal_id"] = "ESP32-ATTEND-01";
String requestBody;
serializeJson(doc, requestBody);`,
    lineExplanations: [
      { lineNumber: 1, explanation: 'Increments total scans counter for dashboard telemetry.' },
      { lineNumber: 2, explanation: 'Increments Check-In or Check-Out counter based on mode.' },
      { lineNumber: 5, explanation: 'Allocates fixed 256-byte stack JSON buffer (avoids heap fragmentation).' },
      { lineNumber: 10, explanation: 'Serializes JSON object into requestBody string.' },
    ],
    simpleExample: 'Packages the card ID, direction, and terminal name into a clean JSON message.',
  },
  {
    id: 'I',
    title: 'I. LCD, LED & Buzzer Feedback',
    provenance: 'Verbatim from PDF Report',
    provenanceDetail: 'Exact feedback sequences from Report Pages 18–19.',
    simpleExplanation:
      'Flashes the Green LED, sounds two quick beeps when scanning, and prints the resolved student name returned by Google Sheets on the LCD.',
    technicalExplanation:
      'Triggers immediate local feedback in loop() (<100 ms), then updates the LCD with `resDoc["name"]` and `direction + " OK"` upon HTTP 200/302 response (Page 19).',
    roleInProject: 'Gives students instant confirmation without waiting for network latency.',
    inputsOutputs: { inputs: 'Card UID & HTTP JSON response', outputs: 'LCD text, Green LED pulse, dual buzzer beeps' },
    concepts: ['Dual-Beep Pattern', 'JSON Deserialization of Server Name'],
    keyFunctions: [
      { name: 'deserializeJson(resDoc, response)', signature: 'ArduinoJson', description: 'Extracts userName returned by Code.gs.' },
    ],
    codeTitle: 'Report Page 19 — Response Feedback on LCD',
    codeExcerpt: `String response = http.getString();
StaticJsonDocument<256> resDoc;
deserializeJson(resDoc, response);
String userName = resDoc["name"] | "Recorded";

lcd.setCursor(0, 0);
lcd.print(userName.substring(0, 16));
lcd.setCursor(0, 1);
lcd.print(direction + " OK");`,
    lineExplanations: [
      { lineNumber: 1, explanation: 'Reads JSON response returned by Google Apps Script.' },
      { lineNumber: 4, explanation: 'Extracts resolved student name, defaulting to "Recorded".' },
      { lineNumber: 7, explanation: 'Truncates name to 16 chars so it fits cleanly on LCD row 0.' },
      { lineNumber: 9, explanation: 'Prints "Check-In OK" or "Check-Out OK" on LCD row 1.' },
    ],
    simpleExample: 'After sending the tap, the screen greets the student by name!',
  },
  {
    id: 'J',
    title: 'J. Cloud HTTPS Communication (logAttendance)',
    provenance: 'Verbatim from PDF Report',
    provenanceDetail: 'Exact code from Report Section 7.7 (Page 19).',
    simpleExplanation:
      'Opens a secure HTTPS connection to Google Apps Script, handles Google’s 302 redirect, sends the JSON payload, and falls back to LittleFS if anything fails.',
    technicalExplanation:
      'Uses `WiFiClientSecure` (`setInsecure()` for RAM savings), sets `HTTPC_STRICT_FOLLOW_REDIRECTS` and 6000 ms timeout, checks `httpCode == 200 || httpCode == 302`, and calls `queueOfflineRecord()` on any error.',
    roleInProject: 'Reliably delivers attendance events to Google Sheets.',
    inputsOutputs: { inputs: 'requestBody JSON + GOOGLE_SCRIPT_URL', outputs: 'HTTP 200/302 confirmation or LittleFS queue' },
    concepts: ['HTTP 302 Redirect Following', '6000ms Timeout', 'Graceful Fallback'],
    keyFunctions: [
      { name: 'http.setFollowRedirects(HTTPC_STRICT_FOLLOW_REDIRECTS)', signature: 'HTTPClient', description: 'Follows Google script redirect.' },
      { name: 'http.POST(requestBody)', signature: 'int httpCode', description: 'Sends JSON payload over TLS.' },
    ],
    codeTitle: 'Report Page 19 (Section 7.7) — HTTPS POST Client',
    codeExcerpt: `WiFiClientSecure client;
client.setInsecure(); // Skip root CA verification for lightweight RAM footprint
HTTPClient http;

if (http.begin(client, GOOGLE_SCRIPT_URL)) {
  http.addHeader("Content-Type", "application/json");
  http.setFollowRedirects(HTTPC_STRICT_FOLLOW_REDIRECTS);
  http.setTimeout(6000);
  int httpCode = http.POST(requestBody);
  if (httpCode == 200 || httpCode == 302) {
    // Parse name & display OK on LCD
  } else {
    queueOfflineRecord(uid, direction);
  }
  http.end();
} else {
  queueOfflineRecord(uid, direction);
}`,
    lineExplanations: [
      { lineNumber: 2, explanation: 'Skips root CA verification to save RAM (Page 19 comment).' },
      { lineNumber: 7, explanation: 'Mandatory for Google Apps Script which returns 302 before 200 OK.' },
      { lineNumber: 8, explanation: 'Sets 6-second timeout so network stalls do not hang indefinitely.' },
      { lineNumber: 13, explanation: 'Automatically falls back to LittleFS if HTTP status is not 200/302.' },
    ],
    simpleExample: 'Sends the attendance record to Google over HTTPS; if the internet hiccups, saves it locally instead.',
  },
  {
    id: 'K',
    title: 'K. Offline Storage (LittleFS Queue & Replay Status)',
    provenance: 'Partial / Described in PDF Report (Full Function Body Omitted)',
    provenanceDetail: 'queueOfflineRecord() is verbatim from Page 19; the background reconnect replay loop is described in Section 3.6 (Page 6) and Section 5.7 (Page 11) without printed C++ code.',
    simpleExplanation:
      'When Wi-Fi is disconnected or the cloud fails, the ESP32 appends each record as a JSON line inside `/offline_queue.json` in LittleFS flash memory.',
    technicalExplanation:
      'Uses append-only NDJSON writes (`FILE_APPEND`) to minimize SPI flash sector erasures (Report Section 5.7, Page 11). Note: Page 6 refers to `/littlefs/offline_queue.json` while Page 19 opens `"/offline_queue.json"`. The reconnect drain/replay function is architecturally specified on Pages 6 & 11 but omitted from the printed source listing on Pages 16–19.',
    roleInProject: 'Guarantees zero data loss during campus Wi-Fi drops.',
    inputsOutputs: { inputs: 'uid + direction on offline/error', outputs: 'Appended NDJSON line in /offline_queue.json' },
    concepts: ['Append-Only NDJSON', 'Flash Wear Leveling', 'Atomic /queue.tmp Rename (Page 11)'],
    keyFunctions: [
      { name: 'queueOfflineRecord(uid, direction)', signature: 'Verbatim (Page 19)', description: 'Appends NDJSON entry to LittleFS.' },
      { name: 'Reconnect Replay Task', signature: 'Architectural Spec (Pages 6, 11, 15)', description: 'Code body not printed in Pages 16–19.' },
    ],
    codeTitle: 'Report Page 19 (Section 7.7) — queueOfflineRecord()',
    codeExcerpt: `void queueOfflineRecord(String uid, String direction) {
  File f = LittleFS.open("/offline_queue.json", FILE_APPEND);
  if (f) {
    f.printf("{\\"uid\\":\\"%s\\",\\"dir\\":\\"%s\\"}\\n", uid.c_str(), direction.c_str());
    f.close();
  }
}
// Note: Reconnect queue replay & WebServer /api/* handlers are described
// architecturally in Report Sections 3.6, 5.5, 5.7, and 7.2,
// but their C++ function bodies are not included in Pages 16-19.`,
    lineExplanations: [
      { lineNumber: 2, explanation: 'Opens /offline_queue.json in LittleFS append mode.' },
      { lineNumber: 4, explanation: 'Appends one NDJSON line per offline scan without rewriting earlier flash blocks.' },
      { lineNumber: 5, explanation: 'Closes file immediately so data persists safely across power loss.' },
      { lineNumber: 8, explanation: 'Honest audit note: reconnect replay & REST handlers are not printed in Pages 16–19.' },
    ],
    simpleExample: 'Saves missed scans safely into flash storage whenever Wi-Fi goes down.',
  },
];

export const GOOGLE_APPS_SCRIPT_CODE = `/**
 * Enterprise RFID Smart Attendance Backend - Production Release (Report Page 14)
 * Handles multi-terminal concurrent POST ingestion and student verification.
 */
function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: "ONLINE", service: "ESP32 RFID Attendance Engine",
    timestamp: new Date().toISOString()
  })).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    // Acquire exclusive lock with 10-second timeout to handle peak morning rush
    lock.waitLock(10000);
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var logSheet = ss.getSheetByName("Attendance_Logs");
    var studentSheet = ss.getSheetByName("Student_List");

    var uid = (data.uid || "").toUpperCase().trim();
    var direction = data.direction || "Check-In";
    var terminalId = data.terminal_id || "TERMINAL-01";

    // Query Student Directory for UID mapping
    var studentData = studentSheet.getDataRange().getValues();
    var userName = "Unknown Student";
    var rollNo = "N/A";
    var authStatus = "Authorized";

    for (var i = 1; i < studentData.length; i++) {
      if (studentData[i][0].toString().toUpperCase().trim() === uid) {
        userName = studentData[i][1];
        rollNo = studentData[i][2];
        authStatus = studentData[i][6] || "Authorized";
        break;
      }
    }

    var now = new Date();
    var dateStr = Utilities.formatDate(now, "Asia/Kolkata", "yyyy-MM-dd");
    var timeStr = Utilities.formatDate(now, "Asia/Kolkata", "HH:mm:ss");
    var fullStamp = dateStr + " " + timeStr;

    // Append immutable transaction row
    logSheet.appendRow([fullStamp, dateStr, timeStr, uid, userName, rollNo, authStatus, direction, terminalId]);
    SpreadsheetApp.flush();

    return ContentService.createTextOutput(JSON.stringify({
      status: "success", uid: uid, name: userName,
      roll_no: rollNo, direction: direction, timestamp: fullStamp
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error", message: err.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}`;

export const API_ENDPOINTS: ApiEndpoint[] = [
  {
    method: 'GET',
    path: '/api/status',
    purpose: 'Returns device telemetry, uptime, free heap, Wi-Fi RSSI, and LittleFS queue depth.',
    requestExample: 'GET /api/status HTTP/1.1\nHost: <esp32-local-ip>',
    responseExample: `{\n  "uptime": 1240,\n  "rssi": -61,\n  "queue_depth": 0\n}`,
    practicalUse: 'Displays live Wi-Fi RSSI, uptime, and queue health on the standalone Web Administration Dashboard (Report Page 10–11).',
    provenance: 'Documented in Report Section 5.5 Table (Page 11). Route C++ implementation omitted from Pages 16–19.',
  },
  {
    method: 'GET',
    path: '/api/logs',
    purpose: 'Returns array of recent local attendance transactions from the 50-entry SRAM circular ring buffer.',
    requestExample: 'GET /api/logs HTTP/1.1\nHost: <esp32-local-ip>',
    responseExample: `[\n  {\n    "timestamp": "2026-10-29T14:32:05Z",\n    "uid": "5A C2 89 1F",\n    "direction": "IN",\n    "terminal_id": "ESP32-ATTEND-01",\n    "sync_status": "CONFIRMED"\n  }\n]`,
    practicalUse: 'Polled every 2 seconds by the dashboard JavaScript engine to render the live scan table (Report Page 10–11).',
    provenance: 'Documented in Report Sections 5.3, 5.5, 5.6 (Pages 10–11).',
  },
  {
    method: 'POST',
    path: '/api/enroll',
    purpose: 'Maps new student/employee Card UID credentials to the master database.',
    requestExample: `{\n  "uid": "E4 B9 33 C0",\n  "name": "New Student"\n}`,
    responseExample: `{\n  "status": "enrolled"\n}`,
    practicalUse: 'Enables in-browser card registration when an unregistered card is tapped (Report Page 10–11). Protected by HTTP Basic Auth + SHA-256 session tokens (Page 10).',
    provenance: 'Documented in Report Sections 5.4 & 5.5 (Pages 10–11).',
  },
  {
    method: 'POST',
    path: '/api/clear',
    purpose: 'Flushes the local SRAM 50-entry transaction log ring buffer.',
    requestExample: `{\n  "confirm": true\n}`,
    responseExample: `{\n  "status": "cleared"\n}`,
    practicalUse: 'Clears local display logs between demonstrations or shifts (Report Page 11).',
    provenance: 'Documented in Report Section 5.5 (Page 11).',
  },
  {
    method: 'POST',
    path: '/api/config',
    purpose: 'Updates institutional Wi-Fi credentials and Google Apps Script Web App URL.',
    requestExample: `{\n  "ssid": "<INSTITUTION_WIFI>",\n  "url": "https://script.google.com/macros/s/<ID>/exec"\n}`,
    responseExample: `{\n  "status": "saved"\n}`,
    practicalUse: 'Reconfigures terminal Wi-Fi or Google endpoint without reflashing firmware (Report Page 5, 11).',
    provenance: 'Documented in Report Section 5.5 (Page 11).',
  },
];

export const GOOGLE_SHEETS_ILLUSTRATIVE_DATA = [
  {
    timestamp: '14:32:05',
    uid: '5A C2 89 1F',
    studentName: 'SK Raihan (Report Sample)',
    rollNumber: '2026-EE-042',
    direction: 'Check-In',
    status: 'Check-In (Synced)',
  },
  {
    timestamp: '14:31:42',
    uid: '3B 8F 12 A4',
    studentName: 'Alex Rivera (Report Sample)',
    rollNumber: '2026-CS-108',
    direction: 'Check-In',
    status: 'Check-In (Synced)',
  },
  {
    timestamp: '14:29:18',
    uid: 'F1 04 77 9C',
    studentName: 'Sarah Jenkins (Report Sample)',
    rollNumber: '2026-ME-015',
    direction: 'Check-Out',
    status: 'Check-Out (Synced)',
  },
  {
    timestamp: '14:27:50',
    uid: '82 D3 45 B1',
    studentName: 'Marcus Vance (Report Sample)',
    rollNumber: '2026-EC-089',
    direction: 'Check-In',
    status: 'Check-In (Queued)',
  },
  {
    timestamp: '14:25:12',
    uid: 'E4 B9 33 C0',
    studentName: 'Unknown Card (Report Sample)',
    rollNumber: 'Unregistered',
    direction: 'Check-In',
    status: 'Access Denied',
  },
];

export const TEST_CASES: TestCaseItem[] = [
  { id: 'T-01', name: 'ESP32 Power & 3.3V Rail Test', subsystem: 'Power / Cap', procedure: 'Apply 5.0V USB; verify 3.3V LDO output and decoupling capacitor polarity before connecting RC522.', expectedOutcome: 'Stable 3.3V rail with zero brownouts during 380 mA Wi-Fi TX bursts (Report p.2–3).', verificationStatus: 'Pending Physical Verification' },
  { id: 'T-02', name: 'RFID Card Detection Test', subsystem: 'RC522 (VSPI)', procedure: 'Present 13.56 MHz card within 35–55 mm of antenna coil.', expectedOutcome: 'PICC_IsNewCardPresent() succeeds in ~22–35 ms (Report p.2, 6).', verificationStatus: 'Pending Physical Verification' },
  { id: 'T-03', name: 'UID Reading & Hex Formatting Test', subsystem: 'RC522 + Firmware', procedure: 'Scan cards and inspect formatted Serial / LCD hex UID string.', expectedOutcome: '4-byte or 7-byte UID formats cleanly (e.g., "5A C2 89 1F", Report p.18).', verificationStatus: 'Pending Physical Verification' },
  { id: 'T-04', name: '16x2 I2C LCD Display Test', subsystem: 'LCD (0x27)', procedure: 'Verify SDA=GPIO 21, SCL=GPIO 22, 100 kHz bus, and custom glyphs.', expectedOutcome: 'Boot banner and custom Wi-Fi/Check/Arrow glyphs render clearly (Report p.17).', verificationStatus: 'Pending Physical Verification' },
  { id: 'T-05', name: 'TTP223 Touch Sensor & Debounce Test', subsystem: 'TTP223 (GPIO 4)', procedure: 'Tap finger dish and hold briefly; verify mode transition.', expectedOutcome: 'Single clean Check-In ↔ Check-Out flip + 30 ms buzzer chirp (Report p.6, 18).', verificationStatus: 'Pending Physical Verification' },
  { id: 'T-06', name: 'Green & Red LED Indicator Test', subsystem: 'LEDs (G32 / G33)', procedure: 'Trigger valid scan and Captive Portal / denied scan states.', expectedOutcome: 'Green LED (GPIO 32) lights on scan; Red LED (GPIO 33) pulses in AP/error states (p.5–6, 18).', verificationStatus: 'Pending Physical Verification' },
  { id: 'T-07', name: 'Active Buzzer Acoustic Test', subsystem: 'Buzzer (GPIO 25)', procedure: 'Trigger mode toggle and card scan events.', expectedOutcome: '30 ms mode chirp and dual 70 ms scan beeps sound clearly without SPI interference (p.5, 18).', verificationStatus: 'Pending Physical Verification' },
  { id: 'T-08', name: 'Wi-Fi STA & Captive Portal Fallback Test', subsystem: 'Wi-Fi / AP', procedure: 'Test with valid router and with unreachable router.', expectedOutcome: 'Shows local IP on LCD when connected, or "Offline Ready" / AP 192.168.4.1 fallback (p.5, 17).', verificationStatus: 'Pending Physical Verification' },
  { id: 'T-09', name: 'Google Sheets HTTPS & LockService Test', subsystem: 'Apps Script', procedure: 'Tap card online and verify Code.gs HTTP 200/302 response and sheet row.', expectedOutcome: '9-column row appended in Attendance_Logs and student name printed on LCD (p.12–14, 19).', verificationStatus: 'Pending Physical Verification' },
  { id: 'T-10', name: 'Embedded Web Dashboard API Test', subsystem: 'WebServer (:80)', procedure: 'Access terminal IP from browser on same Wi-Fi and test /api/status and /api/logs.', expectedOutcome: 'Dashboard loads <120 ms gzipped and polls logs every 2 seconds (Report p.10–11).', verificationStatus: 'Pending Physical Verification' },
  { id: 'T-11', name: 'LittleFS Offline Queue & Sync Test', subsystem: 'LittleFS', procedure: 'Disconnect Wi-Fi, scan card, verify /offline_queue.json append and "Saved to Offline" LCD.', expectedOutcome: 'Offline record persists in LittleFS flash (14 ms write, Report p.6, 19).', verificationStatus: 'Pending Physical Verification' },
];

export const TROUBLESHOOTING_ROWS: TroubleshootingItem[] = [
  { problem: 'ESP32 fails to boot or gets stuck in bootloader loop', possibleCause: 'External peripheral accidentally connected to strapping pins GPIO 0, 2, 12, or 15.', suggestedSolution: 'Ensure all peripherals use only the documented safe GPIOs (4, 5, 18, 19, 21, 22, 23, 25, 27, 32, 33) per Report Page 5.' },
  { problem: 'RC522 fails to read cards or has < 10 mm range', possibleCause: 'Metal screws/copper planes near antenna coil, SPI wires > 80 mm, or RC522 wired to 5V.', suggestedSolution: 'Keep 15 mm metallic keep-out zone around RC522 coil, keep SPI leads < 80 mm, and supply strictly 3.3V (Report Page 3).' },
  { problem: 'ESP32 resets during Wi-Fi connection (Brownout)', possibleCause: '350–380 mA peak Wi-Fi TX surge pulling rail down without adequate decoupling.', suggestedSolution: 'Verify electrolytic decoupling capacitor across power rail (10 µF in diagram / 100 µF low-ESR in report) and use a ≥ 1A 5V USB supply.' },
  { problem: '16x2 I2C LCD stays blank or garbled', possibleCause: 'Wrong contrast pot adjustment, swapped SDA/SCL (21/22), or missing 3.3V pull-ups.', suggestedSolution: 'Adjust PCF8574 contrast pot, verify GPIO 21 (SDA) / GPIO 22 (SCL) / 0x27, and verify 4.7 kΩ pull-ups to 3.3V (Report Page 3).' },
  { problem: 'Google Sheets returns 302 or fails to append row', possibleCause: 'Apps Script Web App not deployed as "Who has access: Anyone", or redirect following disabled.', suggestedSolution: 'Set Execute as: Me & Who has access: Anyone (Page 12), and keep HTTPC_STRICT_FOLLOW_REDIRECTS enabled (Page 19).' },
  { problem: 'Concurrent multi-terminal scans overwrite spreadsheet rows', possibleCause: 'Missing LockService.getScriptLock() synchronization in Code.gs.', suggestedSolution: 'Verify lock.waitLock(10000) and SpreadsheetApp.flush() in Code.gs (Report Page 13–14).' },
];

export const APPLICATIONS_LIST = [
  { title: 'Universities & Colleges', description: 'Streamlined lecture hall attendance, automated attendance scoring via COUNTIFS, and absence alerts (Report Page 13, 20).' },
  { title: 'Schools & Classrooms', description: 'Eliminates manual morning roll calls with sub-120ms contactless Check-In & Check-Out.' },
  { title: 'Corporate Workspaces & R&D Labs', description: 'Accurate employee shift tracking, access correlation, and automated payroll spreadsheets (Page 20).' },
  { title: 'Manufacturing Facilities', description: 'Shift punch-clock tracking resistant to dust and mechanical switch wear using TTP223 & PETG enclosure (Page 7, 20).' },
  { title: 'Engineering & Robotics Labs', description: 'Logs exact lab arrival and exit durations with multi-terminal Google Sheet consolidation.' },
  { title: 'Training Institutes & Workshops', description: 'Zero-server-cost attendance verification across multi-day bootcamps.' },
];

export const FUTURE_SCOPE_LIST = [
  { title: 'Dual RFID + Biometric Fingerprint', description: 'Optical/capacitive fingerprint fusion to eliminate proxy card sharing (Report Page 20).' },
  { title: 'LTE-M / NB-IoT Cellular Fallback', description: 'Cellular backup connectivity for remote field deployments without Wi-Fi (Page 20).' },
  { title: 'Android / iOS NFC (HCE)', description: 'Host Card Emulation letting students tap smartphones instead of physical PVC cards (Page 20).' },
  { title: 'Encrypted OTA Updates', description: 'Over-The-Air firmware deployment using dual app0/app1 partitions with rollback (Pages 11, 20).' },
  { title: 'TLS Root CA Certificate Pinning', description: 'Upgrade client.setInsecure() (Page 19) to full Google Root CA verification.' },
  { title: 'Automated Email & Telegram Alerts', description: 'Daily 18:00 HTML digest emails and instant unauthorized/banned card alerts (Page 13).' },
];

export const FAQ_ITEMS: FaqItem[] = [
  { id: 1, category: 'RFID Technology', question: 'How does the 13.56 MHz RC522 read a passive card without a battery?', simpleAnswer: 'The card harvests tiny electrical energy wirelessly from the reader’s magnetic field and sends back its ID.', technicalAnswer: 'The MFRC522 PCB coil emits a 13.56 MHz carrier; the card’s internal LC coil harvests power via mutual induction and responds via ISO/IEC 14443-A anti-collision.' },
  { id: 2, category: 'RFID Technology', question: 'What is the effective read distance and why is the enclosure thinned to 1.2 mm?', simpleAnswer: 'It reads from about 3.5 to 5.5 cm away; thinning the plastic over the antenna keeps the signal strong.', technicalAnswer: 'Report Sections 1.3 & 4.4 (Pages 2, 7) specify 35–55 mm nominal range and a 1.20 mm thinned PETG pocket (39.2 × 38.0 mm) to minimize dielectric attenuation.' },
  { id: 3, category: 'RFID Technology', question: 'Why must there be a 15 mm metallic keep-out zone around the RC522 coil?', simpleAnswer: 'Metal right next to the antenna absorbs the radio energy and shrinks the reading distance.', technicalAnswer: 'Report Page 3 Principle 3 explains that copper pours or steel screws induce eddy currents, degrading coil Q-factor.' },
  { id: 4, category: 'ESP32 & Hardware', question: 'Why does the ESP32 avoid GPIO 0, 2, 12, and 15?', simpleAnswer: 'Those pins tell the ESP32 how to start up; connecting sensors to them can trap the board in a reboot loop.', technicalAnswer: 'Report Section 2.5 (Page 5) analyzes ESP32 boot-strapping pins; all 11 connected GPIOs (4, 5, 18, 19, 21, 22, 23, 25, 27, 32, 33) are strictly non-strapping.' },
  { id: 5, category: 'ESP32 & Hardware', question: 'Why is an electrolytic capacitor placed across the power rail?', simpleAnswer: 'Wi-Fi uses sudden bursts of power; the capacitor acts like a mini shock absorber so the ESP32 never resets.', technicalAnswer: 'Report Page 2–3 notes 350–380 mA peak Wi-Fi TX bursts. Note: the Circuit Diagram shows 10 µF 50V across 3.3V/GND, while Report Pages 3–4 specify 100 µF 16V low-ESR + 100 nF MLCC.' },
  { id: 6, category: 'ESP32 & Hardware', question: 'Why are 220-ohm resistors connected to the Green and Red LEDs?', simpleAnswer: 'They limit current so neither the LEDs nor the ESP32 pins burn out.', technicalAnswer: 'Visible as "220R Both" in the Master Circuit Diagram, capping 3.3V GPIO drive current around ~5.5–6.4 mA.' },
  { id: 7, category: 'ESP32 & Hardware', question: 'Why does the active buzzer use a dedicated low-impedance ground return?', simpleAnswer: 'To stop electrical noise from the buzzer from disturbing the sensitive RFID reader.', technicalAnswer: 'Report Section 2.6 (Page 5) isolates buzzer back-EMF spikes away from the MFRC522 analog front-end.' },
  { id: 8, category: 'Protocols & GPIO', question: 'Why does the RC522 use VSPI while the 16x2 LCD uses I2C?', simpleAnswer: 'SPI is fast for reading card data, while I2C lets the LCD screen work with only two signal wires.', technicalAnswer: 'VSPI (GPIO 5, 18, 19, 23) supports up to 10 MHz (22 ms typical card read), while 100 kHz I2C (GPIO 21, 22 @ 0x27) conserves GPIOs.' },
  { id: 9, category: 'Protocols & GPIO', question: 'Why does the report specify 4.7 kΩ I2C pull-ups to 3.3V when the LCD runs on 5V?', simpleAnswer: 'The screen needs 5V for brightness, but the data wires stay at 3.3V to keep the ESP32 safe.', technicalAnswer: 'Report Page 3 Principle 2 ties PCF8574 open-drain SDA/SCL pull-ups strictly to 3.3V to prevent 5V leakage into ESP32 silicon.' },
  { id: 10, category: 'Check-In & Check-Out', question: 'How does the TTP223 capacitive touch sensor switch modes?', simpleAnswer: 'Touching the pad sends a HIGH signal to GPIO 4, flipping between Check-In and Check-Out with a short chirp.', technicalAnswer: 'TTP223 drives GPIO 4 Active HIGH; firmware applies debounce (250 ms in Page 16 code) and flips isCheckInMode (Page 18).' },
  { id: 11, category: 'Dual-Core & Firmware', question: 'How does the ESP32 keep card taps under 120 ms even when Wi-Fi is slow?', simpleAnswer: 'One processor core handles physical sensors while the other core handles Wi-Fi and cloud uploads.', technicalAnswer: 'Report Sections 1.1 & 7.1 (Pages 1, 15) assign real-time I/O to Core 1 and networking/TLS/LittleFS to Core 0 via FreeRTOS queues (though Pages 16–19 print a single-loop excerpt).' },
  { id: 12, category: 'Dual-Core & Firmware', question: 'Why did the report choose 20 Hz polling over hardware IRQ interrupts for the RC522?', simpleAnswer: 'Checking every 50 ms is still instant to humans but ignores stray radio noise.', technicalAnswer: 'Report Section 7.3.2 (Page 15) notes 20 Hz polling avoids RF noise false-triggers while keeping latency <50 ms.' },
  { id: 13, category: 'Google Sheets & Cloud', question: 'What happens when multiple terminals send attendance at the exact same second?', simpleAnswer: 'Google Apps Script uses a queue lock so two students never overwrite each other’s rows.', technicalAnswer: 'Code.gs (Page 14) uses LockService.getScriptLock().waitLock(10000) and SpreadsheetApp.flush() before releasing the lock.' },
  { id: 14, category: 'Google Sheets & Cloud', question: 'Why does the ESP32 check for HTTP 302 as well as HTTP 200?', simpleAnswer: 'Google Apps Script always forwards requests to a second secure link before confirming.', technicalAnswer: 'Google Apps Script returns HTTP 302 Location: script.googleusercontent.com; Page 19 enables HTTPC_STRICT_FOLLOW_REDIRECTS.' },
  { id: 15, category: 'Google Sheets & Cloud', question: 'How does the Google Sheet convert a Card UID into a student’s name?', simpleAnswer: 'The Apps Script looks up the UID in the "Student_List" tab and writes the full details into "Attendance_Logs".', technicalAnswer: 'Report Section 6.2 & 6.7 (Pages 12, 14) show Student_List (Columns A–G) resolving Name, Roll_Number, and Auth_Status.' },
  { id: 16, category: 'Google Sheets & Cloud', question: 'Why isn’t a hardware RTC clock module needed for timestamps?', simpleAnswer: 'Google’s cloud servers stamp the exact date and time automatically when saving the row.', technicalAnswer: 'Report Page 13–14 uses Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss").' },
  { id: 17, category: 'Web Dashboard & API', question: 'How does the embedded web dashboard load in under 120 ms on an ESP32?', simpleAnswer: 'The HTML, CSS, and JavaScript files are shrunk and gzipped right inside flash memory.', technicalAnswer: 'Report Section 5.4.1 (Page 10) compresses assets from 184 KB down to <24 KB (.gz) served with Content-Encoding: gzip.' },
  { id: 18, category: 'Web Dashboard & API', question: 'What REST endpoints are documented for the Web Dashboard?', simpleAnswer: 'Five endpoints manage status, live logs, card enrollment, log clearing, and Wi-Fi/URL config.', technicalAnswer: 'GET /api/status, GET /api/logs, POST /api/enroll, POST /api/clear, and POST /api/config (Report Page 11).' },
  { id: 19, category: 'Web Dashboard & API', question: 'What happens if the school Wi-Fi password changes?', simpleAnswer: 'The terminal creates its own setup Wi-Fi hotspot so an admin can update credentials from a browser.', technicalAnswer: 'Report Section 3.2 (Page 5) spawns ESP32-Attendance-AP at 192.168.4.1 with a Red LED heartbeat.' },
  { id: 20, category: 'Offline & LittleFS', question: 'How does LittleFS prevent wearing out the ESP32 flash memory?', simpleAnswer: 'It adds new offline scans at the end of a file instead of rewriting the whole file every time.', technicalAnswer: 'Report Section 5.7 (Page 11) uses append-only NDJSON, LittleFS dynamic wear-leveling, and atomic /queue.tmp renaming.' },
  { id: 21, category: 'Offline & LittleFS', question: 'What is inside the 4 MB flash partition table?', simpleAnswer: 'Two slots for safe firmware updates plus dedicated space for offline logs and web files.', technicalAnswer: 'Report Section 5.8 (Page 11): app0 (1,280 KB), app1 (1,280 KB), littlefs (1,472 KB), and nvs (20 KB).' },
  { id: 22, category: 'Firmware & BIN', question: 'What is the difference between the C++ source and RFID_Attendance_System_ESP32_v3.0.0.bin?', simpleAnswer: 'Source code is human-readable instructions; the .bin file is compiled machine code ready to flash onto the chip.', technicalAnswer: 'The PDF documents Hardware/Firmware v1.0 source excerpts (Pages 16–19), while the .bin filename indicates a v3.0.0 compiled binary image (not decompilable back into original C++ source).' },
  { id: 23, category: 'Security & Audit', question: 'Are there any discrepancies between the PDF report and the circuit diagram?', simpleAnswer: 'Yes—a few minor differences like capacitor size and BOM omissions, which we document openly.', technicalAnswer: 'Diagram shows 10 µF 50V cap and 220R Both resistors; Report specifies 100 µF 16V caps (p.3–4) and omits 220Ω resistors from BOM table (p.4). Debounce is 30/50/250 ms across pages.' },
  { id: 24, category: 'Security & Audit', question: 'What security improvement is needed for production HTTPS?', simpleAnswer: 'Replacing setInsecure() with a pinned Google root security certificate.', technicalAnswer: 'Page 19 uses client.setInsecure() to save RAM; production deployments should embed Google Root CA verification alongside HTTP Basic Auth on admin routes (Page 10).' },
  { id: 25, category: 'Mechanical & Enclosure', question: 'How does the custom 3D-printed PETG enclosure protect the electronics and amplify sound?', simpleAnswer: 'It houses all parts neatly inside a 116×136×28 mm case with a sound funnel for the buzzer and a slim window for fast RFID taps.', technicalAnswer: 'Report Sections 4.1–4.5 (Pages 7–9) specify a two-piece 116 × 136 × 28 mm PETG enclosure with M3 brass heat-set inserts, a 1.20 mm thinned tap pocket, capacitive finger dish, and a 0.8 mm internal acoustic labyrinth yielding 85 dBA @ 10 cm.' },
  { id: 26, category: 'Security & Audit', question: 'How are administrative actions like enrolling new cards protected on the local Web Dashboard?', simpleAnswer: 'Only authorized administrators with a login can enroll cards, clear logs, or change Wi-Fi settings.', technicalAnswer: 'Report Section 5.4.2 (Page 10) specifies HTTP Basic Authentication paired with SHA-256 session tokens protecting POST /api/enroll, /api/clear, and /api/config, while public secrets are redacted in documentation.' },
];

export const PRESENTATION_SLIDES: PresentationSlide[] = [
  { id: 1, title: 'RFID Smart Attendance System', subtitle: 'Developers: Himnesh Yadav & Shourya Singh Rajput · Guide & Contributor: Aditya Jain', bulletPoints: ['Project Developers: Himnesh Yadav & Shourya Singh Rajput · Technical Guide & Contributor: Aditya Jain', 'ESP32 Dual-Core (240 MHz) IoT Attendance Automation with Web Dashboard & Google Sheets Integration', 'Sub-120ms contactless 13.56 MHz MFRC522 identification with TTP223 Check-In / Check-Out switching'], diagramType: 'overview', speakerNotes: 'Welcome judges! This RFID Smart Attendance System was developed by student developers Himnesh Yadav and Shourya Singh Rajput, with technical guidance and contribution from Aditya Jain.' },
  { id: 2, title: 'System Block Architecture', subtitle: 'Dual-Core Workload Partitioning (Report Page 1 & 15)', bulletPoints: ['Core 1 (Real-Time): MFRC522 SPI polling, TTP223 touch, I2C LCD, LEDs & Buzzer', 'Core 0 (Network): Wi-Fi STA/AP, Async Web Server, LittleFS Queue & HTTPS Client', 'Prevents 380–850 ms network handshakes from delaying card scans'], diagramType: 'overview', speakerNotes: 'By splitting real-time I/O onto Core 1 and TLS networking onto Core 0, local feedback stays under 120 milliseconds.' },
  { id: 3, title: 'Master Hardware & Circuit Diagram', subtitle: 'Verified Non-Strapping GPIO Allocation (Report Pages 3–5)', bulletPoints: ['RC522 VSPI: SS=G5, SCK=G18, MISO=G19, MOSI=G23, RST=G27 (Strictly 3.3V)', '16x2 I2C LCD (0x27): SDA=G21, SCL=G22 (5V VIN, 3.3V pull-ups)', 'TTP223 Touch: G4 · Green LED: G32 · Red LED: G33 (220R) · Buzzer: G25'], diagramType: 'circuit', speakerNotes: 'All 11 GPIOs avoid ESP32 boot-strapping pins (0, 2, 12, 15) for 100% crash-free startups.' },
  { id: 4, title: 'Mixed-Signal & Mechanical Engineering', subtitle: 'Signal Integrity & 3D-Printed Enclosure (Report Pages 3, 7–9)', bulletPoints: ['15 mm metallic keep-out zone around RC522 coil + 1.20 mm thinned PETG tap pocket', 'SPI traces < 80 mm · Electrolytic decoupling across power rail against 380 mA TX spikes', 'Internal 0.8 mm acoustic labyrinth waveguide amplifies buzzer to 85 dBA'], diagramType: 'hardware', speakerNotes: 'Even the mechanical housing is RF-optimized: thinned to 1.2 mm over the coil while keeping dust out.' },
  { id: 5, title: '12-Step Operational Pipeline', subtitle: 'Deterministic Latency From Tap to Sheet (Report Page 6)', bulletPoints: ['RFID Tag Read: 22 ms typical · Local LCD/LED/Buzzer Feedback: 45 ms typical', 'LittleFS Flash Write: 14 ms · HTTPS TLS POST: 380 ms · Apps Script: 210 ms', 'Authorized scan triggers Green LED + dual 70 ms beeps; denied triggers Red LED'], diagramType: 'working', speakerNotes: 'Students get instant audio-visual feedback in under 100 ms without waiting in line for HTTPS responses.' },
  { id: 6, title: 'Check-In / Check-Out Toggle (TTP223)', subtitle: 'Capacitive Touch Direction Switching', bulletPoints: ['Solid-state TTP223 (HW-763) outputs Active HIGH on GPIO 4', 'Software debounce (250 ms in firmware code) prevents false flips', '30 ms chirp + LCD line 2 update confirms mode before card tap'], diagramType: 'touch', speakerNotes: 'A capacitive finger dish replaces mechanical buttons that wear out over thousands of taps.' },
  { id: 7, title: 'Firmware Implementation (Pages 16–19)', subtitle: 'Production Firmware v1.0 C++ Architecture', bulletPoints: ['10 Libraries: WiFi, HTTPClient, WiFiClientSecure, SPI, MFRC522, Wire, LCD, LittleFS, JSON, WebServer', 'Custom 5x8 LCD glyphs (Wi-Fi, Check, Arrow) + hex UID normalization', 'Captive Portal AP fallback (192.168.4.1) when institutional Wi-Fi is unreachable'], diagramType: 'firmware', speakerNotes: 'Our firmware formats UID bytes to match Google Sheets primary keys and gracefully handles offline Wi-Fi timeouts.' },
  { id: 8, title: 'Flash Partition Map & BIN Deployment', subtitle: '4 MB SPI NOR Flash & Compiled Binary (Report Page 11)', bulletPoints: ['Partitions: app0 (1,280 KB) + app1 (1,280 KB) for OTA rollback, littlefs (1,472 KB), nvs (20 KB)', 'Compilation converts C++ source into binary machine images (.bin)', 'Binary filename v3.0.0 noted distinctly from Report Hardware/Firmware v1.0'], diagramType: 'bin', speakerNotes: 'Dual app0/app1 partitions support future OTA firmware rollbacks while littlefs holds web UI assets and offline logs.' },
  { id: 9, title: 'Embedded Web Dashboard & REST API', subtitle: 'In-Flash Gzipped UI (<24 KB) & 5 Endpoints (Pages 10–11)', bulletPoints: ['GET /api/status & GET /api/logs (2-second polling over 50-entry SRAM ring buffer)', 'POST /api/enroll, POST /api/clear & POST /api/config (HTTP Basic Auth + SHA-256)', 'Serves gzipped HTML/CSS/JS in under 120 ms directly from ESP32 flash'], diagramType: 'api', speakerNotes: 'Administrators can enroll new cards and monitor live logs on any browser without external servers.' },
  { id: 10, title: 'Google Sheets Serverless Backend (Code.gs)', subtitle: 'Dual-Sheet Schema & LockService Concurrency (Pages 12–14)', bulletPoints: ['Workbook tabs: Attendance_Logs (9 columns) + Student_List (Card_UID primary key)', 'LockService.getScriptLock().waitLock(10000) prevents concurrent multi-terminal race conditions', 'Server-side Asia/Kolkata timestamps eliminate hardware RTC clock drift'], diagramType: 'sheets', speakerNotes: 'LockService ensures multiple classroom terminals can post simultaneously without overwriting rows.' },
  { id: 11, title: 'Zero-Loss Offline Flash Vault (LittleFS)', subtitle: 'Wear-Leveled NDJSON Store-and-Forward', bulletPoints: ['Append-only writes to /offline_queue.json protect 100k-cycle NOR flash endurance', 'Triggers automatically on Wi-Fi drop, 429 quota limit, or 500 server error', 'Brownout-protected atomic renaming (/queue.tmp) prevents filesystem corruption'], diagramType: 'offline', speakerNotes: 'If campus Wi-Fi goes down, records save to LittleFS in 14 ms and sync automatically on reconnect.' },
  { id: 12, title: 'Verification, Roadmap & Project Credits', subtitle: 'Developers: Himnesh Yadav & Shourya Singh Rajput · Guide & Contributor: Aditya Jain', bulletPoints: ['Project Developers: Himnesh Yadav & Shourya Singh Rajput | Guide & Contributor: Aditya Jain', 'Audit: Documented diagram vs report differences & 11 bench verification checks transparently', 'Roadmap: Biometric fingerprint 2FA, LTE-M/NB-IoT, Smartphone NFC (HCE) & Encrypted OTA'], diagramType: 'future', speakerNotes: 'Thank you for reviewing the RFID Smart Attendance System developed by Himnesh Yadav and Shourya Singh Rajput, with technical guidance and contribution from Aditya Jain.' },
];

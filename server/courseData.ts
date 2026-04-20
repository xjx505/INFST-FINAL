export interface ConceptCard {
  id: string;
  title: string;
  explanation: string;
  icon: string;
}

export interface QuizQuestion {
  id: string;
  type: "multiple-choice" | "scenario";
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export interface ChapterData {
  chapterNumber: number;
  title: string;
  description: string;
  conceptCards: ConceptCard[];
  quizQuestions: QuizQuestion[];
  diagramSvg: string;
}

const computerStructureDiagram = `<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      .diagram-box { fill: none; stroke: #8b7355; stroke-width: 2; stroke-dasharray: 5,5; }
      .diagram-text { fill: #d4a574; font-family: 'Courier Prime', monospace; font-size: 14px; font-weight: bold; }
      .diagram-arrow { stroke: #8b7355; stroke-width: 2; fill: none; marker-end: url(#arrowhead); }
      .arrow-head { fill: #8b7355; }
    </style>
    <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" class="arrow-head"/>
    </marker>
  </defs>
  
  <!-- Central circle -->
  <circle cx="400" cy="200" r="80" class="diagram-box"/>
  <text x="400" y="205" text-anchor="middle" class="diagram-text">COMPUTER</text>
  
  <!-- Input -->
  <rect x="50" y="150" width="100" height="100" class="diagram-box"/>
  <text x="100" y="200" text-anchor="middle" class="diagram-text">INPUT</text>
  <path d="M 150 200 L 320 200" class="diagram-arrow"/>
  
  <!-- Processing -->
  <rect x="650" y="150" width="100" height="100" class="diagram-box"/>
  <text x="700" y="200" text-anchor="middle" class="diagram-text">PROCESSING</text>
  <path d="M 480 200 L 650 200" class="diagram-arrow"/>
  
  <!-- Output -->
  <rect x="300" y="300" width="200" height="60" class="diagram-box"/>
  <text x="400" y="335" text-anchor="middle" class="diagram-text">OUTPUT & STORAGE</text>
  <path d="M 400 280 L 400 300" class="diagram-arrow"/>
</svg>`;

const motherboardDiagram = `<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      .mb-box { fill: none; stroke: #8b7355; stroke-width: 2; stroke-dasharray: 5,5; }
      .mb-text { fill: #d4a574; font-family: 'Courier Prime', monospace; font-size: 12px; }
      .mb-label { fill: #c9a876; font-family: 'Courier Prime', monospace; font-size: 11px; }
    </style>
  </defs>
  
  <!-- Motherboard outline -->
  <rect x="50" y="30" width="700" height="350" class="mb-box"/>
  <text x="400" y="50" text-anchor="middle" class="mb-text" font-size="16" font-weight="bold">MOTHERBOARD</text>
  
  <!-- CPU Socket -->
  <rect x="100" y="100" width="80" height="80" class="mb-box"/>
  <text x="140" y="145" text-anchor="middle" class="mb-label">CPU</text>
  
  <!-- RAM Slots -->
  <rect x="250" y="100" width="40" height="80" class="mb-box"/>
  <text x="270" y="145" text-anchor="middle" class="mb-label">RAM</text>
  <rect x="320" y="100" width="40" height="80" class="mb-box"/>
  <text x="340" y="145" text-anchor="middle" class="mb-label">RAM</text>
  
  <!-- BIOS Chip -->
  <rect x="450" y="100" width="60" height="60" class="mb-box"/>
  <text x="480" y="135" text-anchor="middle" class="mb-label">BIOS</text>
  
  <!-- Power Connectors -->
  <rect x="600" y="100" width="50" height="50" class="mb-box"/>
  <text x="625" y="130" text-anchor="middle" class="mb-label">PWR</text>
  
  <!-- PCI Slots -->
  <rect x="100" y="230" width="500" height="50" class="mb-box"/>
  <text x="350" y="260" text-anchor="middle" class="mb-label">PCI/PCIe EXPANSION SLOTS</text>
  
  <!-- SATA Connectors -->
  <rect x="650" y="230" width="50" height="50" class="mb-box"/>
  <text x="675" y="260" text-anchor="middle" class="mb-label">SATA</text>
</svg>`;

const cpuCycleDiagram = `<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      .cycle-box { fill: none; stroke: #8b7355; stroke-width: 2; stroke-dasharray: 5,5; }
      .cycle-text { fill: #d4a574; font-family: 'Courier Prime', monospace; font-size: 14px; font-weight: bold; }
      .cycle-arrow { stroke: #8b7355; stroke-width: 2; fill: none; marker-end: url(#arrowhead); }
      .arrow-head { fill: #8b7355; }
    </style>
    <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" class="arrow-head"/>
    </marker>
  </defs>
  
  <!-- Fetch -->
  <rect x="50" y="150" width="120" height="100" class="cycle-box"/>
  <text x="110" y="195" text-anchor="middle" class="cycle-text">FETCH</text>
  <text x="110" y="215" text-anchor="middle" class="cycle-text" font-size="11">Instruction</text>
  
  <!-- Decode -->
  <rect x="230" y="150" width="120" height="100" class="cycle-box"/>
  <text x="290" y="195" text-anchor="middle" class="cycle-text">DECODE</text>
  <text x="290" y="215" text-anchor="middle" class="cycle-text" font-size="11">Interpret</text>
  
  <!-- Execute -->
  <rect x="410" y="150" width="120" height="100" class="cycle-box"/>
  <text x="470" y="195" text-anchor="middle" class="cycle-text">EXECUTE</text>
  <text x="470" y="215" text-anchor="middle" class="cycle-text" font-size="11">Process</text>
  
  <!-- Store -->
  <rect x="590" y="150" width="120" height="100" class="cycle-box"/>
  <text x="650" y="195" text-anchor="middle" class="cycle-text">STORE</text>
  <text x="650" y="215" text-anchor="middle" class="cycle-text" font-size="11">Result</text>
  
  <!-- Arrows -->
  <path d="M 170 200 L 230 200" class="cycle-arrow"/>
  <path d="M 350 200 L 410 200" class="cycle-arrow"/>
  <path d="M 530 200 L 590 200" class="cycle-arrow"/>
  <path d="M 650 250 L 650 300 L 110 300 L 110 250" class="cycle-arrow"/>
</svg>`;

const biosBoot = `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      .boot-box { fill: none; stroke: #8b7355; stroke-width: 2; stroke-dasharray: 5,5; }
      .boot-text { fill: #d4a574; font-family: 'Courier Prime', monospace; font-size: 12px; font-weight: bold; }
      .boot-arrow { stroke: #8b7355; stroke-width: 2; fill: none; marker-end: url(#arrowhead); }
      .arrow-head { fill: #8b7355; }
    </style>
    <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" class="arrow-head"/>
    </marker>
  </defs>
  
  <!-- Power On -->
  <rect x="300" y="20" width="200" height="60" class="boot-box"/>
  <text x="400" y="55" text-anchor="middle" class="boot-text">1. POWER ON</text>
  <path d="M 400 80 L 400 120" class="boot-arrow"/>
  
  <!-- POST -->
  <rect x="300" y="120" width="200" height="60" class="boot-box"/>
  <text x="400" y="155" text-anchor="middle" class="boot-text">2. POST (Hardware Check)</text>
  <path d="M 400 180 L 400 220" class="boot-arrow"/>
  
  <!-- BIOS Setup -->
  <rect x="300" y="220" width="200" height="60" class="boot-box"/>
  <text x="400" y="255" text-anchor="middle" class="boot-text">3. BIOS Configuration</text>
  <path d="M 400 280 L 400 320" class="boot-arrow"/>
  
  <!-- Boot Device -->
  <rect x="300" y="320" width="200" height="60" class="boot-box"/>
  <text x="400" y="355" text-anchor="middle" class="boot-text">4. Find Boot Device</text>
  <path d="M 400 380 L 400 420" class="boot-arrow"/>
  
  <!-- OS Load -->
  <rect x="300" y="420" width="200" height="60" class="boot-box"/>
  <text x="400" y="455" text-anchor="middle" class="boot-text">5. Load Operating System</text>
</svg>`;

const osArchitecture = `<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      .os-box { fill: none; stroke: #8b7355; stroke-width: 2; stroke-dasharray: 5,5; }
      .os-text { fill: #d4a574; font-family: 'Courier Prime', monospace; font-size: 12px; font-weight: bold; }
    </style>
  </defs>
  
  <!-- User Applications -->
  <rect x="50" y="20" width="700" height="70" class="os-box"/>
  <text x="400" y="60" text-anchor="middle" class="os-text">USER APPLICATIONS (Word, Browser, etc.)</text>
  
  <!-- OS Kernel -->
  <rect x="50" y="120" width="700" height="70" class="os-box"/>
  <text x="400" y="160" text-anchor="middle" class="os-text">OPERATING SYSTEM KERNEL (Process, Memory, File Management)</text>
  
  <!-- Device Drivers -->
  <rect x="50" y="220" width="700" height="70" class="os-box"/>
  <text x="400" y="260" text-anchor="middle" class="os-text">DEVICE DRIVERS (Hardware Communication)</text>
  
  <!-- Hardware -->
  <rect x="50" y="320" width="700" height="70" class="os-box"/>
  <text x="400" y="360" text-anchor="middle" class="os-text">HARDWARE (CPU, RAM, Disk, Peripherals)</text>
</svg>`;

const deviceManagement = `<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      .dm-box { fill: none; stroke: #8b7355; stroke-width: 2; stroke-dasharray: 5,5; }
      .dm-text { fill: #d4a574; font-family: 'Courier Prime', monospace; font-size: 12px; font-weight: bold; }
      .dm-arrow { stroke: #8b7355; stroke-width: 2; fill: none; marker-end: url(#arrowhead); }
      .arrow-head { fill: #8b7355; }
    </style>
    <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" class="arrow-head"/>
    </marker>
  </defs>
  
  <!-- Device Manager -->
  <rect x="300" y="50" width="200" height="60" class="dm-box"/>
  <text x="400" y="85" text-anchor="middle" class="dm-text">DEVICE MANAGER</text>
  
  <!-- Branches -->
  <path d="M 350 110 L 200 150" class="dm-arrow"/>
  <path d="M 400 110 L 400 150" class="dm-arrow"/>
  <path d="M 450 110 L 600 150" class="dm-arrow"/>
  
  <!-- Categories -->
  <rect x="100" y="150" width="200" height="60" class="dm-box"/>
  <text x="200" y="185" text-anchor="middle" class="dm-text">Storage Devices</text>
  
  <rect x="300" y="150" width="200" height="60" class="dm-box"/>
  <text x="400" y="185" text-anchor="middle" class="dm-text">Network Adapters</text>
  
  <rect x="500" y="150" width="200" height="60" class="dm-box"/>
  <text x="600" y="185" text-anchor="middle" class="dm-text">Display Adapters</text>
  
  <!-- Examples -->
  <text x="200" y="250" text-anchor="middle" class="dm-text" font-size="10">HDD, SSD, USB</text>
  <text x="400" y="250" text-anchor="middle" class="dm-text" font-size="10">Ethernet, WiFi</text>
  <text x="600" y="250" text-anchor="middle" class="dm-text" font-size="10">GPU, Monitor</text>
</svg>`;

const driverInstallation = `<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      .di-box { fill: none; stroke: #8b7355; stroke-width: 2; stroke-dasharray: 5,5; }
      .di-text { fill: #d4a574; font-family: 'Courier Prime', monospace; font-size: 12px; font-weight: bold; }
      .di-arrow { stroke: #8b7355; stroke-width: 2; fill: none; marker-end: url(#arrowhead); }
      .arrow-head { fill: #8b7355; }
    </style>
    <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" class="arrow-head"/>
    </marker>
  </defs>
  
  <!-- Step 1 -->
  <rect x="50" y="50" width="150" height="60" class="di-box"/>
  <text x="125" y="85" text-anchor="middle" class="di-text">1. Detect</text>
  <path d="M 200 80 L 250 80" class="di-arrow"/>
  
  <!-- Step 2 -->
  <rect x="250" y="50" width="150" height="60" class="di-box"/>
  <text x="325" y="85" text-anchor="middle" class="di-text">2. Install</text>
  <path d="M 400 80 L 450 80" class="di-arrow"/>
  
  <!-- Step 3 -->
  <rect x="450" y="50" width="150" height="60" class="di-box"/>
  <text x="525" y="85" text-anchor="middle" class="di-text">3. Configure</text>
  <path d="M 600 80 L 650 80" class="di-arrow"/>
  
  <!-- Step 4 -->
  <rect x="650" y="50" width="100" height="60" class="di-box"/>
  <text x="700" y="85" text-anchor="middle" class="di-text">4. Ready</text>
  
  <!-- Details -->
  <text x="125" y="150" text-anchor="middle" class="di-text" font-size="10">Hardware Found</text>
  <text x="325" y="150" text-anchor="middle" class="di-text" font-size="10">Driver Files</text>
  <text x="525" y="150" text-anchor="middle" class="di-text" font-size="10">System Setup</text>
  <text x="700" y="150" text-anchor="middle" class="di-text" font-size="10">Working</text>
</svg>`;

const backupStrategy = `<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      .bs-box { fill: none; stroke: #8b7355; stroke-width: 2; stroke-dasharray: 5,5; }
      .bs-text { fill: #d4a574; font-family: 'Courier Prime', monospace; font-size: 12px; font-weight: bold; }
      .bs-arrow { stroke: #8b7355; stroke-width: 2; fill: none; marker-end: url(#arrowhead); }
      .arrow-head { fill: #8b7355; }
    </style>
    <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" class="arrow-head"/>
    </marker>
  </defs>
  
  <!-- Original Data -->
  <rect x="50" y="100" width="150" height="80" class="bs-box"/>
  <text x="125" y="145" text-anchor="middle" class="bs-text">ORIGINAL</text>
  <text x="125" y="165" text-anchor="middle" class="bs-text" font-size="10">Files & Data</text>
  
  <!-- Backup 1 -->
  <path d="M 200 140 L 250 140" class="bs-arrow"/>
  <rect x="250" y="100" width="150" height="80" class="bs-box"/>
  <text x="325" y="145" text-anchor="middle" class="bs-text">BACKUP 1</text>
  <text x="325" y="165" text-anchor="middle" class="bs-text" font-size="10">External Drive</text>
  
  <!-- Backup 2 -->
  <path d="M 200" d="M 200 200 L 250 200" class="bs-arrow"/>
  <rect x="250" y="160" width="150" height="80" class="bs-box"/>
  <text x="325" y="205" text-anchor="middle" class="bs-text">BACKUP 2</text>
  <text x="325" y="225" text-anchor="middle" class="bs-text" font-size="10">Cloud Storage</text>
  
  <!-- Recovery -->
  <path d="M 400 140 L 450 140" class="bs-arrow"/>
  <rect x="450" y="100" width="150" height="80" class="bs-box"/>
  <text x="525" y="145" text-anchor="middle" class="bs-text">RECOVERY</text>
  <text x="525" y="165" text-anchor="middle" class="bs-text" font-size="10">Data Restored</text>
</svg>`;

const cmdDirectoryTree = `<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      .cmd-text { fill: #d4a574; font-family: 'Courier Prime', monospace; font-size: 11px; }
      .cmd-line { stroke: #8b7355; stroke-width: 1; }
    </style>
  </defs>
  
  <text x="50" y="30" class="cmd-text" font-weight="bold">C:\\ DIRECTORY STRUCTURE</text>
  
  <text x="50" y="60" class="cmd-text">C:\\</text>
  <line x1="60" y1="65" x2="80" y2="65" class="cmd-line"/>
  
  <text x="90" y="60" class="cmd-text">├─ Windows</text>
  <text x="90" y="80" class="cmd-text">├─ Program Files</text>
  <text x="90" y="100" class="cmd-text">├─ Users</text>
  <line x1="100" y1="105" x2="120" y2="105" class="cmd-line"/>
  <text x="130" y="100" class="cmd-text">├─ Documents</text>
  <text x="130" y="120" class="cmd-text">├─ Downloads</text>
  <text x="130" y="140" class="cmd-text">├─ Desktop</text>
  <text x="90" y="160" class="cmd-text">├─ ProgramData</text>
  <text x="90" y="180" class="cmd-text">└─ Temp</text>
  
  <text x="50" y="220" class="cmd-text" font-size="10">Common Commands:</text>
  <text x="50" y="240" class="cmd-text" font-size="10">DIR - List files</text>
  <text x="50" y="260" class="cmd-text" font-size="10">CD - Change directory</text>
  <text x="50" y="280" class="cmd-text" font-size="10">COPY - Copy files</text>
  <text x="50" y="300" class="cmd-text" font-size="10">DEL - Delete files</text>
</svg>`;

const networkTopology = `<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      .net-box { fill: none; stroke: #8b7355; stroke-width: 2; stroke-dasharray: 5,5; }
      .net-text { fill: #d4a574; font-family: 'Courier Prime', monospace; font-size: 12px; font-weight: bold; }
      .net-line { stroke: #8b7355; stroke-width: 2; }
    </style>
  </defs>
  
  <!-- Internet -->
  <rect x="300" y="20" width="200" height="60" class="net-box"/>
  <text x="400" y="55" text-anchor="middle" class="net-text">INTERNET</text>
  
  <!-- Router -->
  <line x1="400" y1="80" x2="400" y2="120" class="net-line"/>
  <rect x="300" y="120" width="200" height="60" class="net-box"/>
  <text x="400" y="155" text-anchor="middle" class="net-text">ROUTER</text>
  
  <!-- Devices -->
  <line x1="400" y1="180" x2="200" y2="220" class="net-line"/>
  <line x1="400" y1="180" x2="400" y2="220" class="net-line"/>
  <line x1="400" y1="180" x2="600" y2="220" class="net-line"/>
  
  <rect x="100" y="220" width="200" height="60" class="net-box"/>
  <text x="200" y="255" text-anchor="middle" class="net-text">COMPUTER</text>
  
  <rect x="300" y="220" width="200" height="60" class="net-box"/>
  <text x="400" y="255" text-anchor="middle" class="net-text">LAPTOP</text>
  
  <rect x="500" y="220" width="200" height="60" class="net-box"/>
  <text x="600" y="255" text-anchor="middle" class="net-text">PRINTER</text>
</svg>`;

const printerTypes = `<svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      .pt-box { fill: none; stroke: #8b7355; stroke-width: 2; stroke-dasharray: 5,5; }
      .pt-text { fill: #d4a574; font-family: 'Courier Prime', monospace; font-size: 12px; font-weight: bold; }
      .pt-label { fill: #c9a876; font-family: 'Courier Prime', monospace; font-size: 10px; }
    </style>
  </defs>
  
  <text x="400" y="30" text-anchor="middle" class="pt-text" font-size="14">PRINTER TYPES</text>
  
  <!-- Inkjet -->
  <rect x="50" y="70" width="200" height="100" class="pt-box"/>
  <text x="150" y="110" text-anchor="middle" class="pt-text">INKJET</text>
  <text x="150" y="130" text-anchor="middle" class="pt-label">Color printing</text>
  <text x="150" y="145" text-anchor="middle" class="pt-label">Home/Office</text>
  
  <!-- Laser -->
  <rect x="300" y="70" width="200" height="100" class="pt-box"/>
  <text x="400" y="110" text-anchor="middle" class="pt-text">LASER</text>
  <text x="400" y="130" text-anchor="middle" class="pt-label">Fast printing</text>
  <text x="400" y="145" text-anchor="middle" class="pt-label">Business</text>
  
  <!-- Thermal -->
  <rect x="550" y="70" width="200" height="100" class="pt-box"/>
  <text x="650" y="110" text-anchor="middle" class="pt-text">THERMAL</text>
  <text x="650" y="130" text-anchor="middle" class="pt-label">Receipt/Label</text>
  <text x="650" y="145" text-anchor="middle" class="pt-label">Retail</text>
</svg>`;

export const courseData: ChapterData[] = [
  {
    chapterNumber: 1,
    title: "Understand How Computers Work",
    description: "Learn the four fundamental functions that all computers perform: input, processing, output, and storage.",
    conceptCards: [
      {
        id: "1-1",
        title: "Input",
        explanation: "Computers accept data and instructions from many sources including keyboards, mice, touchscreens, microphones, and sensors. Input devices convert physical actions into digital signals.",
        icon: "Keyboard",
      },
      {
        id: "1-2",
        title: "Processing",
        explanation: "The CPU (Central Processing Unit) is the brain of the computer. It executes instructions and performs calculations on the input data, transforming it into useful information.",
        icon: "Cpu",
      },
      {
        id: "1-3",
        title: "Output",
        explanation: "Computers display or transmit processed information through output devices like monitors, speakers, printers, and network connections. This allows users to see results.",
        icon: "Monitor",
      },
      {
        id: "1-4",
        title: "Storage",
        explanation: "Data is stored on hard drives, SSDs, or other storage media for future use. Storage allows computers to retain information even after power is turned off.",
        icon: "HardDrive",
      },
    ],
    quizQuestions: [
      {
        id: "q1-1",
        type: "multiple-choice",
        question: "Which of the following is NOT one of the four basic computing functions?",
        options: ["Input", "Processing", "Output", "Encryption"],
        correctAnswer: "Encryption",
        explanation: "The four basic functions are input, processing, output, and storage. Encryption is a security feature, not a fundamental computing function.",
      },
      {
        id: "q1-2",
        type: "scenario",
        question: "You type a document in Microsoft Word, save it to your hard drive, and print it. Which functions are you using?",
        options: ["Input and Output only", "Input, Processing, Output, and Storage", "Processing and Storage only", "Output and Storage only"],
        correctAnswer: "Input, Processing, Output, and Storage",
        explanation: "Typing is input, Word processes the text, printing is output, and saving is storage. All four functions are used.",
      },
    ],
    diagramSvg: computerStructureDiagram,
  },
  {
    chapterNumber: 2,
    title: "Introduction to Computer Parts",
    description: "Explore the main components of a computer and understand how they work together on the motherboard.",
    conceptCards: [
      {
        id: "2-1",
        title: "Motherboard",
        explanation: "The main circuit board that connects all computer components. It contains the CPU socket, RAM slots, BIOS chip, and expansion slots for additional hardware.",
        icon: "Box",
      },
      {
        id: "2-2",
        title: "CPU Socket",
        explanation: "The socket on the motherboard where the processor is installed. Different socket types support different processor families.",
        icon: "Cpu",
      },
      {
        id: "2-3",
        title: "RAM Slots",
        explanation: "Memory modules (RAM) are installed in these slots. RAM provides temporary storage for data and programs currently in use.",
        icon: "MemoryStick",
      },
      {
        id: "2-4",
        title: "BIOS Chip",
        explanation: "Contains the BIOS firmware that initializes hardware during startup and provides basic input/output services to the operating system.",
        icon: "Settings",
      },
      {
        id: "2-5",
        title: "Expansion Slots",
        explanation: "PCI and PCIe slots allow you to add expansion cards like graphics cards, sound cards, or network adapters to extend computer functionality.",
        icon: "Layers",
      },
    ],
    quizQuestions: [
      {
        id: "q2-1",
        type: "multiple-choice",
        question: "What is the primary function of the motherboard?",
        options: ["Store data permanently", "Connect all computer components", "Process all calculations", "Display graphics"],
        correctAnswer: "Connect all computer components",
        explanation: "The motherboard is the main circuit board that connects and allows communication between all computer components.",
      },
      {
        id: "q2-2",
        type: "multiple-choice",
        question: "Which component stores temporary data while the computer is running?",
        options: ["Hard Drive", "BIOS", "RAM", "CPU"],
        correctAnswer: "RAM",
        explanation: "RAM (Random Access Memory) provides temporary storage for data and programs currently in use. It is cleared when the computer is powered off.",
      },
    ],
    diagramSvg: motherboardDiagram,
  },
  {
    chapterNumber: 3,
    title: "BIOS and CMOS",
    description: "Understand the BIOS firmware and CMOS battery that control your computer's startup process and settings.",
    conceptCards: [
      {
        id: "3-1",
        title: "BIOS",
        explanation: "Basic Input/Output System firmware that runs before the operating system. It initializes hardware, performs POST (Power-On Self Test), and loads the bootloader.",
        icon: "Settings",
      },
      {
        id: "3-2",
        title: "CMOS",
        explanation: "Complementary Metal-Oxide-Semiconductor chip that stores BIOS settings. Powered by a small battery so settings persist even when the computer is off.",
        icon: "Battery",
      },
      {
        id: "3-3",
        title: "POST",
        explanation: "Power-On Self Test runs automatically when you start the computer. It checks that all hardware components are functioning properly before loading the OS.",
        icon: "CheckCircle",
      },
      {
        id: "3-4",
        title: "Boot Sequence",
        explanation: "The order in which the BIOS searches for bootable devices (hard drive, USB, CD-ROM). You can change this in BIOS settings to boot from different devices.",
        icon: "Download",
      },
    ],
    quizQuestions: [
      {
        id: "q3-1",
        type: "multiple-choice",
        question: "What does POST stand for?",
        options: ["Power Operating System Test", "Power-On Self Test", "Processor Operating System Test", "Post Operating System Test"],
        correctAnswer: "Power-On Self Test",
        explanation: "POST (Power-On Self Test) is a diagnostic routine that runs when the computer starts to verify that hardware is functioning correctly.",
      },
      {
        id: "q3-2",
        type: "scenario",
        question: "Your computer loses all BIOS settings after you turn it off. What is the most likely cause?",
        options: ["Hard drive failure", "CMOS battery is dead", "CPU is overheating", "RAM is defective"],
        correctAnswer: "CMOS battery is dead",
        explanation: "The CMOS battery maintains BIOS settings when the computer is powered off. A dead battery causes settings to be lost.",
      },
    ],
    diagramSvg: biosBoot,
  },
  {
    chapterNumber: 4,
    title: "Disk Management",
    description: "Learn how to manage hard drives, partitions, and storage devices in your computer.",
    conceptCards: [
      {
        id: "4-1",
        title: "Hard Drive",
        explanation: "Primary storage device that permanently stores files, programs, and the operating system. Data persists even when the computer is off.",
        icon: "HardDrive",
      },
      {
        id: "4-2",
        title: "Partitions",
        explanation: "Divisions of a hard drive that function as separate logical drives. You can have multiple partitions on one physical drive for organization and backup purposes.",
        icon: "FolderOpen",
      },
      {
        id: "4-3",
        title: "File Systems",
        explanation: "Methods for organizing and storing files. Common file systems include NTFS (Windows), FAT32, and exFAT. Each has different capabilities and compatibility.",
        icon: "Copy",
      },
      {
        id: "4-4",
        title: "SSD vs HDD",
        explanation: "SSDs (Solid State Drives) are faster and more reliable than HDDs (Hard Disk Drives) but more expensive. SSDs use flash memory; HDDs use spinning magnetic platters.",
        icon: "Zap",
      },
    ],
    quizQuestions: [
      {
        id: "q4-1",
        type: "multiple-choice",
        question: "What is the main advantage of an SSD over a traditional HDD?",
        options: ["Lower cost", "Faster speed", "Larger capacity", "Better compatibility"],
        correctAnswer: "Faster speed",
        explanation: "SSDs are significantly faster than HDDs because they use flash memory instead of spinning magnetic platters, resulting in quicker boot times and file access.",
      },
      {
        id: "q4-2",
        type: "multiple-choice",
        question: "What is a partition?",
        options: ["A type of file system", "A division of a hard drive", "A backup of your data", "A security feature"],
        correctAnswer: "A division of a hard drive",
        explanation: "A partition is a logical division of a hard drive that functions as a separate drive. You can have multiple partitions on one physical drive.",
      },
    ],
    diagramSvg: cpuCycleDiagram,
  },
  {
    chapterNumber: 5,
    title: "Operating System",
    description: "Understand what an operating system is and how it manages computer resources and user applications.",
    conceptCards: [
      {
        id: "5-1",
        title: "OS Definition",
        explanation: "Software that manages hardware resources and provides services to applications. It acts as an intermediary between users and hardware, handling memory, processes, and I/O.",
        icon: "Settings",
      },
      {
        id: "5-2",
        title: "Process Management",
        explanation: "The OS allocates CPU time to different programs, allowing multitasking. Each process gets a time slice to execute, creating the illusion of simultaneous execution.",
        icon: "Activity",
      },
      {
        id: "5-3",
        title: "Memory Management",
        explanation: "The OS manages RAM allocation to programs and handles virtual memory (using hard drive space as temporary RAM) when physical memory is full.",
        icon: "MemoryStick",
      },
      {
        id: "5-4",
        title: "File Management",
        explanation: "The OS organizes files into directories and manages read/write operations. It handles file permissions and ensures data integrity.",
        icon: "FolderOpen",
      },
    ],
    quizQuestions: [
      {
        id: "q5-1",
        type: "multiple-choice",
        question: "What is the primary role of an operating system?",
        options: ["Run applications", "Manage hardware resources", "Store files", "Display graphics"],
        correctAnswer: "Manage hardware resources",
        explanation: "The OS manages CPU, memory, storage, and other hardware resources, allocating them to applications and users as needed.",
      },
      {
        id: "q5-2",
        type: "scenario",
        question: "You have 8GB of RAM but want to run programs that need 12GB total. How does the OS help?",
        options: ["It refuses to run the programs", "It uses virtual memory on the hard drive", "It compresses the data", "It deletes other programs"],
        correctAnswer: "It uses virtual memory on the hard drive",
        explanation: "When physical RAM is insufficient, the OS uses virtual memory—a portion of the hard drive—to temporarily store data, allowing programs to run.",
      },
    ],
    diagramSvg: osArchitecture,
  },
  {
    chapterNumber: 6,
    title: "Computer Management",
    description: "Learn to manage devices, drivers, and system resources using Windows Device Manager and administrative tools.",
    conceptCards: [
      {
        id: "6-1",
        title: "Device Manager",
        explanation: "Windows tool that displays all hardware devices connected to your computer. Shows device status, drivers, and allows you to update or troubleshoot devices.",
        icon: "Settings",
      },
      {
        id: "6-2",
        title: "Device Categories",
        explanation: "Devices are organized by type: storage devices (hard drives, USB), network adapters (Ethernet, WiFi), display adapters (graphics cards), and others.",
        icon: "Layers",
      },
      {
        id: "6-3",
        title: "Driver Status",
        explanation: "Device Manager shows if drivers are working properly (green checkmark), have issues (yellow triangle), or are missing (red X). You can update drivers here.",
        icon: "AlertTriangle",
      },
      {
        id: "6-4",
        title: "Troubleshooting",
        explanation: "If a device isn't working, Device Manager helps identify the problem. You can disable/enable devices, update drivers, or uninstall and reinstall them.",
        icon: "Wrench",
      },
    ],
    quizQuestions: [
      {
        id: "q6-1",
        type: "multiple-choice",
        question: "Where do you go to see all hardware devices and their status in Windows?",
        options: ["Control Panel", "Device Manager", "System Settings", "File Explorer"],
        correctAnswer: "Device Manager",
        explanation: "Device Manager is the Windows tool that displays all connected hardware devices and their status, allowing you to manage and troubleshoot them.",
      },
      {
        id: "q6-2",
        type: "scenario",
        question: "Your printer appears in Device Manager with a yellow triangle. What does this indicate?",
        options: ["The printer is working fine", "The printer has a problem or missing driver", "The printer is disconnected", "The printer needs to be restarted"],
        correctAnswer: "The printer has a problem or missing driver",
        explanation: "A yellow triangle in Device Manager indicates a device problem, typically a missing or outdated driver that needs to be updated.",
      },
    ],
    diagramSvg: deviceManagement,
  },
  {
    chapterNumber: 7,
    title: "Drivers and Hardware",
    description: "Understand device drivers and how they enable communication between hardware and the operating system.",
    conceptCards: [
      {
        id: "7-1",
        title: "What is a Driver?",
        explanation: "Software that allows the OS to communicate with hardware devices. Each device needs a specific driver for the OS to recognize and control it.",
        icon: "Settings",
      },
      {
        id: "7-2",
        title: "Driver Installation",
        explanation: "When you connect new hardware, the OS detects it and either installs a built-in driver or prompts you to install one from a CD or downloaded file.",
        icon: "Download",
      },
      {
        id: "7-3",
        title: "Driver Updates",
        explanation: "Manufacturers release driver updates to improve performance, fix bugs, and add features. Keeping drivers updated ensures optimal hardware functionality.",
        icon: "RefreshCw",
      },
      {
        id: "7-4",
        title: "Driver Conflicts",
        explanation: "Sometimes drivers conflict with each other or with the OS, causing system instability. Updating or rolling back drivers can resolve these issues.",
        icon: "AlertTriangle",
      },
    ],
    quizQuestions: [
      {
        id: "q7-1",
        type: "multiple-choice",
        question: "What is the primary purpose of a device driver?",
        options: ["Store device data", "Allow OS to communicate with hardware", "Provide user interface", "Manage power consumption"],
        correctAnswer: "Allow OS to communicate with hardware",
        explanation: "A driver is software that enables the operating system to communicate with and control hardware devices. Without drivers, the OS cannot use the hardware.",
      },
      {
        id: "q7-2",
        type: "scenario",
        question: "You install a new graphics card but games run slowly. What should you try first?",
        options: ["Replace the graphics card", "Update the graphics card driver", "Reinstall Windows", "Buy more RAM"],
        correctAnswer: "Update the graphics card driver",
        explanation: "Outdated or missing drivers are a common cause of hardware performance issues. Updating the driver often resolves the problem.",
      },
    ],
    diagramSvg: driverInstallation,
  },
  {
    chapterNumber: 8,
    title: "Backup and Data Protection",
    description: "Learn backup strategies and methods to protect your important data from loss or corruption.",
    conceptCards: [
      {
        id: "8-1",
        title: "Why Backup?",
        explanation: "Backups protect your data from hardware failure, accidental deletion, malware, and natural disasters. Regular backups ensure you never lose important information.",
        icon: "Copy",
      },
      {
        id: "8-2",
        title: "Backup Types",
        explanation: "Full backup copies everything; incremental backup copies only changed files since last backup; differential backup copies changes since last full backup. Each has trade-offs.",
        icon: "Layers",
      },
      {
        id: "8-3",
        title: "Backup Locations",
        explanation: "Store backups on external drives, network storage (NAS), cloud services, or multiple locations. The 3-2-1 rule: 3 copies, 2 different media, 1 offsite.",
        icon: "Cloud",
      },
      {
        id: "8-4",
        title: "Recovery",
        explanation: "Test your backups regularly to ensure they work. When data loss occurs, you can restore files from the backup, minimizing downtime and data loss.",
        icon: "RefreshCw",
      },
    ],
    quizQuestions: [
      {
        id: "q8-1",
        type: "multiple-choice",
        question: "What is the 3-2-1 backup rule?",
        options: ["3 backups daily, 2 weekly, 1 monthly", "3 copies of data, 2 different media types, 1 offsite", "3GB minimum, 2 backups, 1 location", "3 drives, 2 computers, 1 cloud"],
        correctAnswer: "3 copies of data, 2 different media types, 1 offsite",
        explanation: "The 3-2-1 rule ensures data protection: keep 3 copies of important data, use 2 different storage media types, and keep 1 copy in a different location.",
      },
      {
        id: "q8-2",
        type: "scenario",
        question: "Your hard drive fails and you lose all your files. What should you have done?",
        options: ["Used a faster hard drive", "Created regular backups", "Defragmented the drive", "Used more RAM"],
        correctAnswer: "Created regular backups",
        explanation: "Regular backups are the best protection against data loss from hardware failure. Without backups, lost data is often unrecoverable.",
      },
    ],
    diagramSvg: backupStrategy,
  },
  {
    chapterNumber: 9,
    title: "Command Prompt",
    description: "Master the Windows Command Prompt for advanced system management and troubleshooting tasks.",
    conceptCards: [
      {
        id: "9-1",
        title: "What is CMD?",
        explanation: "Command Prompt is a text-based interface to interact with Windows. You type commands to perform tasks like file management, system diagnostics, and network troubleshooting.",
        icon: "Terminal",
      },
      {
        id: "9-2",
        title: "Directory Navigation",
        explanation: "Use CD (Change Directory) to move between folders, DIR to list files, and backslash (\\) to navigate the directory structure. Understanding paths is essential.",
        icon: "FolderOpen",
      },
      {
        id: "9-3",
        title: "File Operations",
        explanation: "Commands like COPY, MOVE, DEL, and REN allow you to manage files. Wildcards (* and ?) help you work with multiple files at once.",
        icon: "Copy",
      },
      {
        id: "9-4",
        title: "System Commands",
        explanation: "Commands like IPCONFIG (network settings), PING (test connectivity), CHKDSK (check disk), and DEFRAG help diagnose and fix system issues.",
        icon: "Wrench",
      },
    ],
    quizQuestions: [
      {
        id: "q9-1",
        type: "multiple-choice",
        question: "What command is used to list files in the current directory?",
        options: ["SHOW", "LIST", "DIR", "DISPLAY"],
        correctAnswer: "DIR",
        explanation: "The DIR command displays a list of files and folders in the current directory, along with file sizes and modification dates.",
      },
      {
        id: "q9-2",
        type: "scenario",
        question: "You need to move from C:\\Users\\John\\Documents to C:\\Windows. What command would you use?",
        options: ["CD C:\\Windows", "MOVE C:\\Windows", "GOTO C:\\Windows", "OPEN C:\\Windows"],
        correctAnswer: "CD C:\\Windows",
        explanation: "The CD (Change Directory) command is used to navigate to different folders. CD C:\\Windows moves you to the Windows directory.",
      },
    ],
    diagramSvg: cmdDirectoryTree,
  },
  {
    chapterNumber: 10,
    title: "Networking Basics",
    description: "Learn networking fundamentals including IP addresses, routers, and how computers communicate over networks.",
    conceptCards: [
      {
        id: "10-1",
        title: "IP Address",
        explanation: "Unique identifier for each device on a network. IPv4 addresses look like 192.168.1.1; IPv6 is the newer standard. Your computer's IP allows it to communicate with other devices.",
        icon: "Globe",
      },
      {
        id: "10-2",
        title: "Router",
        explanation: "Device that connects your computer to the internet and manages traffic between devices on your network. It assigns IP addresses and provides security through firewalls.",
        icon: "Router",
      },
      {
        id: "10-3",
        title: "Network Adapters",
        explanation: "Hardware that enables network communication. Ethernet adapters provide wired connections; WiFi adapters provide wireless. Both are managed in Device Manager.",
        icon: "Network",
      },
      {
        id: "10-4",
        title: "Internet Connection",
        explanation: "Your ISP (Internet Service Provider) provides internet access through your modem. The router distributes this connection to all your devices via Ethernet or WiFi.",
        icon: "Cloud",
      },
    ],
    quizQuestions: [
      {
        id: "q10-1",
        type: "multiple-choice",
        question: "What is the primary function of a router?",
        options: ["Store files", "Connect devices to the internet", "Process data", "Display information"],
        correctAnswer: "Connect devices to the internet",
        explanation: "A router connects your devices to the internet and manages communication between devices on your network. It also provides security through firewalls.",
      },
      {
        id: "q10-2",
        type: "scenario",
        question: "You can't access the internet but your WiFi is connected. What might be wrong?",
        options: ["Your WiFi adapter is broken", "Your router is not connected to the modem", "Your computer needs a restart", "Your ISP is too slow"],
        correctAnswer: "Your router is not connected to the modem",
        explanation: "WiFi connection doesn't guarantee internet access. The router must be connected to the modem to provide internet access to your devices.",
      },
    ],
    diagramSvg: networkTopology,
  },
  {
    chapterNumber: 11,
    title: "Printers and Peripherals",
    description: "Understand different types of printers and how to connect and manage peripheral devices.",
    conceptCards: [
      {
        id: "11-1",
        title: "Printer Types",
        explanation: "Inkjet printers use liquid ink for color printing; laser printers use toner for fast, high-volume printing; thermal printers print receipts and labels without ink.",
        icon: "Printer",
      },
      {
        id: "11-2",
        title: "Connection Methods",
        explanation: "Printers connect via USB (direct to computer), network (Ethernet or WiFi), or Bluetooth. Network printers can be shared among multiple computers.",
        icon: "Network",
      },
      {
        id: "11-3",
        title: "Print Queue",
        explanation: "When you print, the document goes to the print queue. The printer processes documents in order. You can pause, resume, or cancel print jobs from the queue.",
        icon: "Activity",
      },
      {
        id: "11-4",
        title: "Troubleshooting",
        explanation: "Common printer issues include driver problems, connectivity issues, out of ink/toner, and paper jams. Device Manager and print queue help diagnose problems.",
        icon: "Wrench",
      },
    ],
    quizQuestions: [
      {
        id: "q11-1",
        type: "multiple-choice",
        question: "Which printer type is best for high-volume business printing?",
        options: ["Inkjet", "Laser", "Thermal", "3D"],
        correctAnswer: "Laser",
        explanation: "Laser printers are fast, efficient, and cost-effective for high-volume printing. They produce professional-quality output and have low cost-per-page.",
      },
      {
        id: "q11-2",
        type: "scenario",
        question: "Your printer prints very slowly. What is the most likely cause?",
        options: ["The printer is broken", "Outdated or missing printer driver", "The paper is wet", "The printer needs a restart"],
        correctAnswer: "Outdated or missing printer driver",
        explanation: "Outdated or missing drivers are a common cause of printer performance issues. Updating the driver in Device Manager usually resolves slow printing.",
      },
    ],
    diagramSvg: printerTypes,
  },
];

export type ProofMode = 'learning' | 'revision';

export interface SecurityCheckResult {
  id: string;
  label: string;
  status: 'passed' | 'warning' | 'failed';
  detail: string;
}

export interface UploadedDoc {
  id: string;
  name: string;
  sizeMB: number;
  type: 'notes' | 'syllabus' | 'weightage' | 'pyq' | 'model_answer';
  extension: string;
  status: 'approved' | 'rejected';
  uploadedAt: string;
  checks: SecurityCheckResult[];
}

export interface ConceptNode {
  id: string;
  unit: string;
  unitTitle: string;
  title: string;
  weightageMarks: number;
  pyqFrequency: 'High' | 'Medium' | 'Low';
  summary: string;
  whyNeeded: string;
  howItWorks: string[];
  example: string;
  importantPoints: string[];
  sourcePages: string;
  // Learning Mode data
  explainBackPrompt: string;
  coreKeywords: string[];
  commonMisconception: string;
  remediationTip: string;
  quickQuestion: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  // Revision Mode data
  examQuestion: string;
  examMarks: number;
  examKeywords: string[];
  answerStructure: string[];
  modelAnswer: string;
  commonMarkLoss: string;
}

export interface FlashcardItem {
  id: string;
  conceptId: string;
  unit: string;
  front: string;
  back: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuizQuestionItem {
  id: string;
  conceptId: string;
  unit: string;
  type: 'mcq' | 'true_false' | 'application';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MockExamQuestion {
  id: string;
  unit: string;
  topic: string;
  marks: number;
  question: string;
  requiredKeywords: string[];
  suggestedStructure: string;
}

export const SAMPLE_CONCEPTS: ConceptNode[] = [
  {
    id: 'ip-addressing',
    unit: 'Unit 1',
    unitTitle: 'Network Fundamentals & Addressing',
    title: 'IP Addressing (IPv4)',
    weightageMarks: 12,
    pyqFrequency: 'High',
    summary:
      'An IPv4 address is a unique 32-bit logical identifier assigned to every device on a network, written in dotted-decimal notation (four 8-bit octets).',
    whyNeeded:
      'Without a logical address, routers across different networks would have no way to locate a destination device or deliver packets accurately.',
    howItWorks: [
      'A 32-bit address is split into four 8-bit octets (values 0–255).',
      'Every IP address has two parts: the Network ID (which network) and the Host ID (which device).',
      'Public IPs are globally unique for the internet; Private IPs (e.g., 192.168.x.x) are used inside local LANs.',
      'Classful addressing divides IPs into Classes A, B, C, D, and E.',
    ],
    example:
      'In 192.168.1.25/24, the first 24 bits (192.168.1) identify the network, and the last 8 bits (.25) identify the specific laptop on that LAN.',
    importantPoints: [
      'IPv4 uses 32 bits → ~4.3 billion addresses.',
      'IPv6 uses 128 bits to solve IPv4 exhaustion.',
      'Loopback address 127.0.0.1 always refers to the local host.',
    ],
    sourcePages: 'CN_Notes.pdf · pp. 2–5',
    explainBackPrompt:
      'Explain what an IP address is and how the Network ID and Host ID work as if teaching a friend.',
    coreKeywords: ['32-bit', 'network', 'host', 'unique', 'router', 'dotted', 'octet'],
    commonMisconception: 'Confusing IP addresses (logical, changeable) with MAC addresses (physical, burned into hardware).',
    remediationTip:
      'Think of a mailing address: the IP is your postal address (changes when you move networks), while the MAC address is your fingerprint (stays with your device).',
    quickQuestion: {
      prompt: 'How many total bits are in an IPv4 address?',
      options: ['16 bits', '32 bits', '64 bits', '128 bits'],
      correctIndex: 1,
      explanation: 'IPv4 consists of four 8-bit octets: 4 × 8 = 32 bits.',
    },
    examQuestion: 'Define IPv4 addressing. Differentiate between Network ID and Host ID with a suitable example.',
    examMarks: 6,
    examKeywords: ['32-bit', 'logical address', 'dotted-decimal', 'network id', 'host id', 'octet'],
    answerStructure: [
      'Definition (32-bit logical identifier, dotted-decimal)',
      'Network ID vs Host ID explanation',
      'Concrete example (e.g., 192.168.1.25/24)',
      'Key note on Public vs Private / IPv6 motivation',
    ],
    modelAnswer:
      'An IPv4 address is a unique 32-bit logical address expressed in dotted-decimal notation as four 8-bit octets. It is divided into two parts: the Network ID identifies the specific network, while the Host ID identifies a particular device within that network. For example, in 192.168.1.25/24, 192.168.1 is the Network ID and 25 is the Host ID.',
    commonMarkLoss: 'Forgetting to write an example or omitting "32-bit logical address" in the opening definition.',
  },
  {
    id: 'subnetting',
    unit: 'Unit 2',
    unitTitle: 'Subnetting & CIDR',
    title: 'Subnet Masks & Subnetting',
    weightageMarks: 16,
    pyqFrequency: 'High',
    summary:
      'Subnetting divides one large IP network into smaller, manageable sub-networks using a subnet mask to separate network bits from host bits.',
    whyNeeded:
      'Large flat networks waste IP addresses, suffer from excessive broadcast traffic, and are harder to secure and manage.',
    howItWorks: [
      'A subnet mask uses consecutive 1s for the Network portion and 0s for the Host portion.',
      'Bitwise AND between an IP address and its subnet mask yields the Network Address.',
      'Borrowing h bits from the host portion creates 2^h subnets.',
      'Each subnet has (2^n − 2) usable host addresses (subtracting network & broadcast addresses).',
    ],
    example:
      'Mask 255.255.255.0 (/24) keeps 24 network bits and 8 host bits → 2^8 − 2 = 254 usable hosts.',
    importantPoints: [
      'Network address has all host bits = 0.',
      'Broadcast address has all host bits = 1.',
      'Usable hosts formula: 2^n − 2.',
    ],
    sourcePages: 'CN_Notes.pdf · pp. 6–11',
    explainBackPrompt:
      'Explain how a subnet mask separates network and host portions, and why we subtract 2 when counting usable hosts.',
    coreKeywords: ['mask', 'network', 'host', 'bitwise', 'and', 'broadcast', 'borrow'],
    commonMisconception: 'Thinking a subnet mask is another device IP address rather than a bit-filter.',
    remediationTip:
      'Picture a stencil over a 32-bit number: the 1s reveal the Network street name, and the 0s reveal the House number (with 0 reserved for the street itself and all-1s for shouting to every house).',
    quickQuestion: {
      prompt: 'How many usable host addresses are available in a /24 subnet?',
      options: ['256', '254', '126', '510'],
      correctIndex: 1,
      explanation: 'A /24 leaves 8 host bits: 2^8 − 2 = 254 usable hosts (excluding network and broadcast addresses).',
    },
    examQuestion: 'Explain subnetting and the role of a subnet mask. Calculate usable hosts for a /26 network.',
    examMarks: 8,
    examKeywords: ['subnetting', 'subnet mask', 'network portion', 'host portion', 'bitwise and', 'broadcast', '2^n - 2', '62'],
    answerStructure: [
      'Definition of subnetting and its 3 advantages',
      'Role of subnet mask (1s vs 0s, bitwise AND)',
      'Step-by-step calculation for /26 (32−26 = 6 host bits → 2^6 − 2 = 62)',
      'Conclusion noting network & broadcast exclusion',
    ],
    modelAnswer:
      'Subnetting is the process of dividing a large network into smaller logical sub-networks to reduce broadcast traffic, improve security, and conserve IP addresses. A subnet mask separates the network portion (1s) from the host portion (0s) via bitwise AND. For /26, host bits n = 32 − 26 = 6. Total addresses = 2^6 = 64, and usable hosts = 2^6 − 2 = 62 (subtracting network and broadcast addresses).',
    commonMarkLoss: 'Writing 64 instead of 62 usable hosts and skipping the 2^n − 2 formula.',
  },
  {
    id: 'osi-tcp-model',
    unit: 'Unit 3',
    unitTitle: 'Layered Protocol Architecture',
    title: 'OSI vs TCP/IP Reference Model',
    weightageMarks: 14,
    pyqFrequency: 'Medium',
    summary:
      'Layered models organize network communication into modular functions so hardware and software from different vendors can interoperate.',
    whyNeeded:
      'Separating tasks (physical bits, routing, reliable delivery, app UI) makes troubleshooting and upgrading protocols much easier.',
    howItWorks: [
      'OSI has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.',
      'TCP/IP has 4 layers: Network Access, Internet, Transport, Application.',
      'Data moves down the sender stack (encapsulation with headers) and up the receiver stack (decapsulation).',
    ],
    example:
      'When you open an HTTPS website: Application creates HTTP data, Transport wraps it in a TCP segment, Internet adds an IP packet, and Network Access sends an Ethernet frame.',
    importantPoints: [
      'OSI = theoretical reference model (7 layers).',
      'TCP/IP = practical internet model (4 layers).',
      'PDU names: Bits → Frames → Packets → Segments → Data.',
    ],
    sourcePages: 'CN_Notes.pdf · pp. 12–17',
    explainBackPrompt:
      'Describe the difference between the OSI 7-layer model and the TCP/IP 4-layer model, and explain encapsulation in your own words.',
    coreKeywords: ['7', '4', 'layer', 'encapsulation', 'header', 'transport', 'application', 'internet'],
    commonMisconception: 'Assuming the internet actually runs on the 7-layer OSI protocol stack instead of TCP/IP.',
    remediationTip:
      'Think of encapsulation like mailing a letter: you write the message (Data), put it in a labeled envelope (Segment), add the city zip code (Packet), and load it onto a truck (Frame).',
    quickQuestion: {
      prompt: 'Which PDU corresponds to the Network Layer (Layer 3)?',
      options: ['Bit', 'Frame', 'Packet', 'Segment'],
      correctIndex: 2,
      explanation: 'Layer 3 (Network) works with Packets; Layer 2 uses Frames and Layer 4 uses Segments.',
    },
    examQuestion: 'Compare the OSI and TCP/IP reference models using a neat tabular format and explain encapsulation.',
    examMarks: 6,
    examKeywords: ['osi', '7 layers', 'tcp/ip', '4 layers', 'encapsulation', 'decapsulation', 'header', 'pdu'],
    answerStructure: [
      'Brief intro on layered architecture',
      '4-row comparison table (layers, approach, reliability, usage)',
      'Definition of encapsulation/decapsulation with PDU order',
    ],
    modelAnswer:
      'OSI is a 7-layer theoretical reference model developed by ISO, while TCP/IP is a 4-layer practical protocol suite powering the modern internet. Encapsulation adds layer-specific headers as data travels down the sender stack (Data → Segment → Packet → Frame → Bits); decapsulation strips them at the receiver.',
    commonMarkLoss: 'Listing layers out of order or missing PDU names (Segment/Packet/Frame).',
  },
  {
    id: 'routing-algorithms',
    unit: 'Unit 4',
    unitTitle: 'Routing & Switching',
    title: 'Distance Vector vs Link State Routing',
    weightageMarks: 12,
    pyqFrequency: 'Medium',
    summary:
      'Routing algorithms determine the optimal path for packets across interconnected networks using either neighbor-shared tables or full topology maps.',
    whyNeeded:
      'Routers must dynamically adapt when links fail or traffic shifts so packets still reach their destination quickly without looping.',
    howItWorks: [
      'Distance Vector (e.g., RIP) uses Bellman-Ford; routers share their entire table only with direct neighbors.',
      'Link State (e.g., OSPF) uses Dijkstra; routers flood link-state packets so every router builds the full graph.',
      'Link State converges faster and avoids the count-to-infinity routing loop problem.',
    ],
    example:
      'RIP treats every router hop as cost 1 (max 15 hops), whereas OSPF calculates shortest path using actual link bandwidth.',
    importantPoints: [
      'RIP → Distance Vector, Bellman-Ford, max 15 hops.',
      'OSPF → Link State, Dijkstra, fast convergence.',
      'Count-to-infinity is a classic Distance Vector issue.',
    ],
    sourcePages: 'CN_Notes.pdf · pp. 18–22',
    explainBackPrompt:
      'Compare how Distance Vector and Link State routing learn about the network, and mention one weakness of Distance Vector.',
    coreKeywords: ['bellman', 'dijkstra', 'neighbor', 'topology', 'rip', 'ospf', 'convergence', 'loop'],
    commonMisconception: 'Thinking OSPF sends its entire routing table to neighbors like RIP does.',
    remediationTip:
      'Distance Vector is "rumor routing" (trust your neighbor). Link State is "GPS map routing" (every router gets the full map and computes the shortest path with Dijkstra).',
    quickQuestion: {
      prompt: 'Which shortest-path algorithm does Link State routing (OSPF) use?',
      options: ['Bellman-Ford', 'Dijkstra', 'Round Robin', 'Binary Search'],
      correctIndex: 1,
      explanation: 'OSPF uses Dijkstra’s Shortest Path First algorithm on the full link-state topology database.',
    },
    examQuestion: 'Differentiate between Distance Vector and Link State routing with respect to algorithm, updates, and convergence.',
    examMarks: 6,
    examKeywords: ['distance vector', 'link state', 'bellman-ford', 'dijkstra', 'rip', 'ospf', 'convergence', 'count-to-infinity'],
    answerStructure: [
      'Define routing goal briefly',
      'Compare Algorithm, Protocol example, Update scope, Convergence speed',
      'Mention count-to-infinity problem',
    ],
    modelAnswer:
      'Distance Vector routing (RIP) uses the Bellman-Ford algorithm, shares routing tables with immediate neighbors, converges slowly, and suffers from count-to-infinity. Link State routing (OSPF) uses Dijkstra’s algorithm, floods link-state advertisements to build a complete topology map, and achieves fast, loop-free convergence.',
    commonMarkLoss: 'Swapping Bellman-Ford and Dijkstra between RIP and OSPF.',
  },
];

export const INITIAL_DOCS: UploadedDoc[] = [
  {
    id: 'doc-1',
    name: 'CN_Notes_Units_1_to_4.pdf',
    sizeMB: 2.4,
    type: 'notes',
    extension: '.pdf',
    status: 'approved',
    uploadedAt: 'Today, 09:42 AM',
    checks: [
      { id: 'ext', label: 'Extension & MIME validation', status: 'passed', detail: 'application/pdf matches .pdf' },
      { id: 'size', label: 'File size limit (≤ 15 MB)', status: 'passed', detail: '2.4 MB within safe quota' },
      { id: 'magic', label: 'Magic-byte signature check', status: 'passed', detail: 'Header %PDF-1.7 verified' },
      { id: 'clam', label: 'ClamAV malware scan', status: 'passed', detail: '0 threats detected' },
      { id: 'pdf', label: 'PDF active-content inspection', status: 'passed', detail: 'No /JavaScript or /JS objects' },
      { id: 'prompt', label: 'RAG prompt-injection filter', status: 'passed', detail: 'Sanitized as untrusted data' },
    ],
  },
  {
    id: 'doc-2',
    name: 'CN_Syllabus_2026.pdf',
    sizeMB: 0.6,
    type: 'syllabus',
    extension: '.pdf',
    status: 'approved',
    uploadedAt: 'Today, 09:44 AM',
    checks: [
      { id: 'ext', label: 'Extension & MIME validation', status: 'passed', detail: 'application/pdf verified' },
      { id: 'size', label: 'File size limit (≤ 15 MB)', status: 'passed', detail: '0.6 MB within quota' },
      { id: 'magic', label: 'Magic-byte signature check', status: 'passed', detail: 'Header %PDF-1.6 verified' },
      { id: 'clam', label: 'ClamAV malware scan', status: 'passed', detail: '0 threats detected' },
      { id: 'pdf', label: 'PDF active-content inspection', status: 'passed', detail: 'Clean static document' },
      { id: 'prompt', label: 'RAG prompt-injection filter', status: 'passed', detail: 'No override directives' },
    ],
  },
  {
    id: 'doc-3',
    name: 'CN_PYQ_2023_2025.pdf',
    sizeMB: 1.8,
    type: 'pyq',
    extension: '.pdf',
    status: 'approved',
    uploadedAt: 'Today, 09:45 AM',
    checks: [
      { id: 'ext', label: 'Extension & MIME validation', status: 'passed', detail: 'application/pdf verified' },
      { id: 'size', label: 'File size limit (≤ 15 MB)', status: 'passed', detail: '1.8 MB within quota' },
      { id: 'magic', label: 'Magic-byte signature check', status: 'passed', detail: 'Header %PDF-1.5 verified' },
      { id: 'clam', label: 'ClamAV malware scan', status: 'passed', detail: '0 threats detected' },
      { id: 'pdf', label: 'PDF active-content inspection', status: 'passed', detail: 'Clean static document' },
      { id: 'prompt', label: 'RAG prompt-injection filter', status: 'passed', detail: 'Safe educational content' },
    ],
  },
];

export const INITIAL_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-1',
    conceptId: 'ip-addressing',
    unit: 'Unit 1',
    front: 'What is the size of an IPv4 address and how is it structured?',
    back: '32 bits (four 8-bit octets in dotted-decimal format), split into a Network ID and a Host ID.',
    difficulty: 'easy',
  },
  {
    id: 'fc-2',
    conceptId: 'subnetting',
    unit: 'Unit 2',
    front: 'Formula for usable host addresses in a subnet with n host bits?',
    back: '2^n − 2. We subtract 2 for the Network Address (all 0s) and the Broadcast Address (all 1s).',
    difficulty: 'medium',
  },
  {
    id: 'fc-3',
    conceptId: 'osi-tcp-model',
    unit: 'Unit 3',
    front: 'Name the 7 layers of the OSI model in order (bottom to top).',
    back: 'Physical → Data Link → Network → Transport → Session → Presentation → Application.',
    difficulty: 'medium',
  },
  {
    id: 'fc-4',
    conceptId: 'routing-algorithms',
    unit: 'Unit 4',
    front: 'Which algorithm powers OSPF vs RIP?',
    back: 'OSPF (Link State) uses Dijkstra’s algorithm; RIP (Distance Vector) uses Bellman-Ford.',
    difficulty: 'hard',
  },
];

export const INITIAL_QUIZ_QUESTIONS: QuizQuestionItem[] = [
  {
    id: 'q-1',
    conceptId: 'ip-addressing',
    unit: 'Unit 1',
    type: 'mcq',
    difficulty: 'easy',
    question: 'Which address is reserved as the IPv4 loopback address?',
    options: ['192.168.0.1', '127.0.0.1', '10.0.0.1', '255.255.255.0'],
    correctIndex: 1,
    explanation: '127.0.0.1 always routes traffic back to the local host for testing.',
  },
  {
    id: 'q-2',
    conceptId: 'subnetting',
    unit: 'Unit 2',
    type: 'application',
    difficulty: 'medium',
    question: 'A /26 network has how many usable host IP addresses?',
    options: ['30', '62', '64', '126'],
    correctIndex: 1,
    explanation: '32 − 26 = 6 host bits → 2^6 − 2 = 62 usable hosts.',
  },
  {
    id: 'q-3',
    conceptId: 'osi-tcp-model',
    unit: 'Unit 3',
    type: 'true_false',
    difficulty: 'easy',
    question: 'The TCP/IP model has 4 layers and is the practical model used on the internet.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation: 'True. TCP/IP condenses OSI’s 7 layers into 4 practical layers.',
  },
  {
    id: 'q-4',
    conceptId: 'routing-algorithms',
    unit: 'Unit 4',
    type: 'mcq',
    difficulty: 'hard',
    question: 'Which routing issue is classically associated with Distance Vector protocols like RIP?',
    options: ['IPv4 exhaustion', 'Count-to-infinity loop', 'DNS poisoning', 'ARP spoofing'],
    correctIndex: 1,
    explanation: 'Distance Vector protocols suffer from slow convergence and count-to-infinity loops.',
  },
];

export const MOCK_EXAM_QUESTIONS: MockExamQuestion[] = [
  {
    id: 'mx-1',
    unit: 'Unit 1',
    topic: 'IP Addressing (IPv4)',
    marks: 10,
    question: 'Define IPv4 addressing. Explain Network ID vs Host ID and Public vs Private IPs with examples.',
    requiredKeywords: ['32-bit', 'network', 'host', 'private', 'public', 'octet'],
    suggestedStructure: 'Definition → Network/Host split → Private ranges → Example',
  },
  {
    id: 'mx-2',
    unit: 'Unit 2',
    topic: 'Subnet Masks & Subnetting',
    marks: 15,
    question: 'Explain the purpose of a subnet mask and compute the number of subnets and usable hosts for a /26 network.',
    requiredKeywords: ['mask', 'bitwise', 'and', 'broadcast', '62', 'subnet'],
    suggestedStructure: 'Purpose → Bitwise AND rule → /26 calculation → Final answer',
  },
  {
    id: 'mx-3',
    unit: 'Unit 3',
    topic: 'OSI vs TCP/IP',
    marks: 10,
    question: 'Compare OSI (7 layers) and TCP/IP (4 layers) and explain encapsulation with PDU names.',
    requiredKeywords: ['7', '4', 'encapsulation', 'packet', 'frame', 'segment'],
    suggestedStructure: 'Table comparison → Encapsulation flow → PDU sequence',
  },
  {
    id: 'mx-4',
    unit: 'Unit 4',
    topic: 'Routing Algorithms',
    marks: 15,
    question: 'Contrast Distance Vector (RIP) and Link State (OSPF) routing in terms of algorithm, updates, and convergence.',
    requiredKeywords: ['bellman', 'dijkstra', 'rip', 'ospf', 'convergence', 'loop'],
    suggestedStructure: 'Algorithm → Update scope → Convergence & Count-to-infinity',
  },
];

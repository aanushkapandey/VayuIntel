# ✈ VayuIntel — Aviation Intelligence

### From the legends who flew them to the machines that rule the skies.

VayuIntel is an Indian military aviation knowledge and discovery platform designed to bring together aviation technology, squadron heritage, historical milestones and stories of extraordinary courage.

The project aims to combine an immersive digital aviation experience with AI-powered knowledge retrieval and fact verification, making Indian Air Force history and aviation information more accessible, engaging and reliable.

![Project Status](https://img.shields.io/badge/Status-In%20Development-orange)
![React](https://img.shields.io/badge/Frontend-React-61DAFB)
![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6)
![Spring Boot](https://img.shields.io/badge/Backend-Spring%20Boot-6DB33F)
![AI](https://img.shields.io/badge/AI-RAG%20%26%20Agents-blue)

---

## 🌐 Project Vision

Military aviation is more than aircraft and technical specifications. It is a story of innovation, sacrifice, leadership, engineering and national heritage.

VayuIntel aims to create a centralised platform where aviation enthusiasts, researchers, students and curious individuals can explore these stories through interactive interfaces and, ultimately, source-grounded artificial intelligence.

## 🚀 Features

### Aircraft Explorer

Explore the aircraft associated with the Indian Air Force through an interactive fleet directory.

- Aircraft search and category-based filtering
- Aircraft photographs and technical specifications
- Manufacturer and country of origin
- Aircraft roles and historical background
- Interactive aircraft detail panels

### Squadron Explorer

*Different wings. One mission.*

Discover the identities, traditions and legacies of Indian Air Force squadrons and helicopter units.

- Squadron numbers and nicknames
- Historical and operational achievements
- Associated aircraft
- Interactive historical timelines
- Expandable squadron profiles
- Photographic archives
- Historical reference links
- Search and category-based filtering

Featured units include the Golden Arrows, Flying Daggers, Flying Bullets, Tigers and Siachen Pioneers.

### Aircraft Comparison

Explore the differences between military aircraft through structured, side-by-side comparisons.

- Technical specifications
- Aircraft categories and roles
- Manufacturer information
- Performance characteristics
- Comparative aircraft profiles

### IAF Legends

*The people behind the power.*

Discover the stories of distinguished Indian Air Force personnel whose courage, leadership and service shaped Indian aviation history.

- Interactive personality profiles
- Historical photographs
- Stories of courage and leadership
- Gallantry awards and achievements
- Contributions to Indian military aviation

### Aviation History

*Every era has a story. Every flight leaves a legacy.*

Explore the evolution of Indian military aviation through historical milestones, major operations, technological developments and significant events.

### Ask VayuIntel AI — Planned

An aviation-focused AI assistant designed to provide contextual, source-grounded answers about Indian military aviation.

Planned capabilities:

- Retrieval-Augmented Generation (RAG)
- Semantic search
- Natural language queries
- Context-aware responses
- Source citations
- Aviation-specific knowledge retrieval
- Multi-turn conversations

### AI Fact Checker — Planned

An AI-assisted verification system designed to evaluate aviation-related claims against credible historical and official sources.

Planned capabilities:

- Claim extraction
- Evidence retrieval
- Source credibility assessment
- Claim and evidence comparison
- Supported, contradicted and insufficient-evidence classifications
- Transparent verification explanations

---

## 🧠 Proposed AI Architecture

VayuIntel is being developed with an AI-native approach, where artificial intelligence is intended to be a core platform capability rather than an isolated chatbot feature.

```text
                    User Query
                        |
                        v
                Query Processing
                        |
                        v
              Retrieval / Search Agent
                        |
                        v
              Aviation Knowledge Base
                        |
                        v
                Relevant Documents
                        |
                        v
                 LLM Generation
                        |
                        v
               Evidence Validation
                        |
                        v
            Response with Source Citations
```

### Planned AI Components

| Component | Responsibility |
|---|---|
| Retrieval Agent | Retrieve relevant aviation knowledge |
| Research Agent | Collect supporting historical information |
| Fact-Checking Agent | Evaluate claims against retrieved evidence |
| Orchestration Layer | Coordinate AI workflows |
| Vector Database | Store and retrieve document embeddings |
| LLM | Generate contextual responses |
| Evaluation Layer | Assess accuracy, relevance and groundedness |

---

## 🛠️ Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- CSS Variables
- SVG Icons

### Backend

- Java
- Spring Boot
- REST API architecture
- Maven

### Planned AI and Data Technologies

- Large Language Models
- Retrieval-Augmented Generation
- Vector embeddings
- Vector databases
- Agentic AI workflows
- Agent orchestration
- Model Context Protocol (MCP), where applicable

### Development Tools

- Git and GitHub
- Kiro
- Visual Studio Code
- AI-assisted development workflows

---

## 🎨 Design Philosophy

VayuIntel's visual identity draws inspiration from Indian military aviation, combining Air Force blue, midnight navy and saffron accents.

| Colour | Hex Code |
|---|---|
| Deep Midnight Navy | #0B1725 |
| Air Force Blue | #739DB7 |
| Light Sky Blue | #A2C4DA |
| Off White | #F2F5F8 |
| Saffron | #FF9933 |
| Dark Surface | #142233 |

The interface incorporates:

- Light and dark themes
- Responsive layouts
- Theme-aware design tokens
- Aviation-inspired typography
- Interactive historical timelines
- Expandable information panels
- Photographic storytelling
- Reusable UI components

---

## 📂 Project Structure

```text
VayuIntel/
├── frontend/
│   ├── public/
│   │   └── images/
│   │       ├── hero/
│   │       ├── aircraft/
│   │       ├── squadrons/
│   │       ├── legends/
│   │       └── history/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── App.tsx
│   ├── package.json
│   └── tailwind.config.js
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   └── test/
│   └── pom.xml
│
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

Ensure the following tools are installed:

- Node.js and npm
- Java JDK
- Maven
- Git

### Clone the Repository

```bash
git clone <your-repository-url>
cd VayuIntel
```

### Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal.

The default Vite development URL is:

```text
http://localhost:5173
```

### Start the Backend

Open a separate terminal from the project root.

```bash
cd backend
mvn spring-boot:run
```

The default Spring Boot server URL is:

```text
http://localhost:8080
```

---

## 📸 Screenshots

### Home Page

*Legends in the cockpit. Icons in the sky.*

![VayuIntel Home Page](docs/screenshots/homepage.png)

### Aircraft Explorer

![Aircraft Explorer](docs/screenshots/aircraft.png)

### Squadron Explorer

![Squadron Explorer](docs/screenshots/squadrons.png)

### IAF Legends

![IAF Legends](docs/screenshots/legends.png)

### Light and Dark Themes

![Theme Preview](docs/screenshots/themes.png)

---

## 🗺️ Development Roadmap

### Phase 1 — Platform Foundation

- [x] Frontend project setup
- [x] Backend project setup
- [x] Navigation and routing
- [x] Aviation-inspired design system
- [x] Light and dark theme implementation
- [x] Aircraft Explorer interface
- [x] Squadron Explorer interface
- [x] Historical squadron timelines
- [x] Local image asset integration

### Phase 2 — Knowledge and Content

- [ ] Expand the aircraft database
- [ ] Expand the squadron registry
- [ ] Verify historical information
- [ ] Build a structured aviation knowledge base
- [ ] Complete aircraft comparison functionality
- [ ] Expand IAF Legends profiles
- [ ] Complete aviation history content
- [ ] Document image licences and attributions

### Phase 3 — AI Integration

- [ ] Document ingestion pipeline
- [ ] Document chunking and preprocessing
- [ ] Embedding generation
- [ ] Vector database integration
- [ ] Semantic retrieval
- [ ] RAG pipeline
- [ ] Ask VayuIntel AI
- [ ] Agent orchestration
- [ ] AI-powered fact-checking
- [ ] Source citation generation

### Phase 4 — Quality Engineering

- [ ] Unit testing
- [ ] Integration testing
- [ ] REST API testing
- [ ] UI automation
- [ ] End-to-end testing
- [ ] RAG evaluation
- [ ] Hallucination detection
- [ ] Accessibility testing
- [ ] Performance optimisation

### Phase 5 — Deployment

- [ ] CI/CD pipeline
- [ ] Containerisation
- [ ] Cloud deployment
- [ ] Application monitoring
- [ ] Production documentation

---

## 🧪 Quality Engineering Strategy

VayuIntel aims to incorporate quality engineering throughout the software development lifecycle.

The planned testing strategy includes:

- Functional and regression testing
- REST API validation
- UI automation using Selenium
- Backend testing using REST Assured
- Cross-browser compatibility
- AI response relevance evaluation
- Retrieval accuracy evaluation
- Citation correctness validation
- Hallucination and factual consistency evaluation

---

## 📚 Knowledge Sources

The project aims to build its aviation knowledge base using publicly accessible information from credible sources, including:

- Indian Air Force
- Ministry of Defence, Government of India
- Press Information Bureau
- Hindustan Aeronautics Limited
- Defence Research and Development Organisation
- Bharat Rakshak
- Wikimedia Commons
- Published aviation literature and historical archives

Historical information is subject to verification, and third-party photographs remain subject to their respective copyright and licensing requirements.

---

## 🤖 AI-Assisted Development

VayuIntel is also an exploration of AI-native software engineering practices.

The development process incorporates AI-assisted planning, specification-driven development, code generation, manual implementation, debugging and iterative refinement.

The project is intended to demonstrate how conventional software engineering and agentic AI workflows can work together throughout the SDLC while maintaining human oversight and technical understanding.

---

## 🎯 Learning Objectives

Through the development of VayuIntel, the project explores:

- Full-stack application development
- Component-based frontend architecture
- REST API development
- UI/UX engineering
- State management
- Retrieval-Augmented Generation
- Agentic AI systems
- AI evaluation and testing
- Software quality engineering
- Knowledge-driven application design

---

## 👩‍💻 Author

**Anushka Pandey**

B.Tech — Information Technology

Interested in software engineering, artificial intelligence, quality engineering and Indian military aviation.

[LinkedIn](https://linkedin.com/in/27anushka)

---

## 📌 Project Status

VayuIntel is currently under active development. The platform's knowledge base, AI capabilities and verification systems will evolve through subsequent development phases.

This is an independent educational project and is not an official Indian Air Force application.

---

### VayuIntel

**Indian Aviation. Heritage. Intelligence.**

*Built with curiosity. Inspired by courage. Powered by intelligence.*
## License

MIT

## Disclaimer

VayuIntel is an independent educational project and is not affiliated with the Indian Air Force.

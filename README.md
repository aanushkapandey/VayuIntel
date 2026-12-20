# VayuIntel — Indian Military Aviation Knowledge Platform

AI-powered Indian military aviation knowledge and discovery platform.

## Technology Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, React Router
- **Backend**: Java 21, Spring Boot 3.4, Maven, Spring Web, Spring Data JPA
- **Database**: PostgreSQL
- **Future AI Integration**: Spring AI, Gemini API, pgvector, RAG

## Project Structure

```
VayuIntel/
├── frontend/          # React application
│   └── src/
│       ├── components/ # Shared components
│       ├── features/   # Feature-based components
│       └── services/   # API services
├── backend/           # Spring Boot application
│   └── src/main/java/com/vayuintel/
│       ├── controller/ # REST controllers
│       ├── service/    # Business logic
│       ├── repository/ # Data access
│       ├── entity/     # Database entities
│       └── config/     # Configuration
├── data/              # Static data
├── .env.example       # Environment template
└── README.md
```

## Getting Started

### Prerequisites

- Java 21+
- Maven 3.9+
- Node.js 20+
- PostgreSQL 15+

### Backend Setup

1. Configure PostgreSQL:

```sql
CREATE DATABASE vayuintel;
CREATE USER postgres WITH PASSWORD 'postgres';
GRANT ALL PRIVILEGES ON DATABASE vayuintel TO postgres;
```

2. Set environment variables:

```bash
cd backend
cp .env.example .env
# Edit .env with your database credentials
```

3. Run the backend:

```bash
mvn spring-boot:run
```

The backend API will be available at `http://localhost:8080`.

### Frontend Setup

1. Install dependencies:

```bash
cd frontend
npm install
```

2. Run the development server:

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`.

## Available Scripts

### Backend

- `mvn spring-boot:run` — Start the application
- `mvn clean install` — Build the application
- `mvn test` — Run tests

### Frontend

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run preview` — Preview production build
- `npm run lint` — Run ESLint

## Routes

1. `/` — Home
2. `/aircraft` — Aircraft Explorer
3. `/squadrons` — Squadron Explorer
4. `/compare` — Compare Aircraft
5. `/legends` — IAF Legends
6. `/history` — Aviation History
7. `/programmes` — Aviation Programmes
8. `/events` — Airshows & Events
9. `/ask` — Ask VayuIntel AI (placeholder)
10. `/fact-checker` — Defence Fact Checker (placeholder)

## Features (Phase 1)

- Full-stack application with React frontend and Spring Boot backend
- Responsive design with Tailwind CSS
- Complete navigation with React Router
- Health check API endpoint
- CORS configured for frontend connectivity
- Placeholder pages for all routes
- Homepage with comprehensive layout

## Next Steps (Future Phases)

- AI integration with Spring AI and RAG
- PostgreSQL pgvector for vector embeddings
- Fact verification engine
- Comprehensive aviation database
- Authentication and user management
- Automated testing

## License

MIT

## Disclaimer

VayuIntel is an independent educational project and is not affiliated with the Indian Air Force.

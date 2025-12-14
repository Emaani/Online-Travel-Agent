# Jackal Travel Agent - System Architecture

## 1. System Overview
Jackal Travel Agent is a hybrid travel booking platform combining traditional package aggregations with a Generative AI conversational agent.

### High-Level Architecture
- **Frontend**: React SPA (TypeScript, Tailwind, Recharts)
- **API Gateway**: REST/GraphQL Gateway
- **Core Services**:
  - `Auth Service`: JWT, OAuth2 (Google/Facebook)
  - `Package Service`: Aggregation, Normalization, Deduplication
  - `Booking Service`: Availability, Pricing, Payments
  - `AI Service`: RAG Pipeline, Gemini API Integration, Context Management
  - `User Profile Service`: Preferences, History, Vector Profiles
- **Data Layer**:
  - PostgreSQL: Relational data (Users, Bookings, Packages)
  - Redis: Caching (Session, Hot Inventory)
  - Pinecone/Weaviate: Vector Embeddings for RAG

## 2. Database Schema (PostgreSQL)

```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  full_name VARCHAR(255),
  role VARCHAR(50) DEFAULT 'customer', -- 'admin', 'agent', 'customer'
  preferences JSONB, -- Stores dietary, activity levels, budget
  created_at TIMESTAMP DEFAULT NOW()
);

-- Packages Table
CREATE TABLE packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  provider VARCHAR(100), -- 'JackalAdventures', 'Viator', etc.
  title VARCHAR(255),
  description TEXT,
  price DECIMAL(10, 2),
  currency VARCHAR(3) DEFAULT 'USD',
  duration_days INT,
  location VARCHAR(255),
  margin_percentage DECIMAL(5, 2),
  availability_json JSONB,
  images TEXT[],
  rating DECIMAL(3, 2),
  reviews_count INT,
  is_featured BOOLEAN DEFAULT FALSE
);

-- Bookings Table
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  package_id UUID REFERENCES packages(id),
  status VARCHAR(50), -- 'pending', 'confirmed', 'cancelled', 'completed'
  total_amount DECIMAL(10, 2),
  travel_dates JSONB, -- { start: '2024-01-01', end: '2024-01-07' }
  payment_status VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 3. API Endpoints Strategy

### Auth
- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/auth/profile`

### Packages
- `GET /api/packages` (Query params: destination, date, budget)
- `GET /api/packages/:id`
- `POST /api/packages/search` (Vector search for AI recommendations)

### AI Agent
- `POST /api/ai/chat` (Handles RAG context retrieval + Gemini generation)
- `POST /api/ai/recommend` (Structured output for package lists)

### Bookings
- `POST /api/bookings` (Create tentative booking)
- `POST /api/bookings/:id/payment` (Process payment gateway)

## 4. Frontend Implementation
The current codebase implements the Frontend Application using React 18, TailwindCSS, and the Google Gemini API for the conversational agent simulation.

-- Enable UUID extension (Better for distributed systems than simple Integers)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. ENUMS (Strict Data Control)
CREATE TYPE seat_status AS ENUM ('AVAILABLE', 'LOCKED', 'SOLD');

-- 2. USERS TABLE
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. EVENTS TABLE
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    total_tickets INT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. SEATS TABLE (The High-Traffic Table)
CREATE TABLE seats (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID REFERENCES events(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id), -- Nullable (only filled when locked/sold)
    
    status seat_status DEFAULT 'AVAILABLE',
    seat_number VARCHAR(10) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    
    -- 🚀 OPTIMISTIC LOCKING CORE
    -- This number increments on every update. 
    -- If the DB version != App version, the update fails.
    version INT DEFAULT 1,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. INDEXES (Vital for Performance)
-- Without these, your 1M user app will crawl.
CREATE INDEX idx_seats_event_status ON seats(event_id, status);
CREATE INDEX idx_users_email ON users(email);
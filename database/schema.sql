-- PostgreSQL Schema Reference for Burhan SK - Bank of Baroda CSP
-- Run: CREATE DATABASE burhan_bob_csp;
-- Note: Spring Boot JPA (ddl-auto=update) also creates/updates these tables automatically.

CREATE TABLE IF NOT EXISTS banking_services (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(60) NOT NULL,
    short_description VARCHAR(300) NOT NULL,
    detailed_description TEXT,
    processing_time VARCHAR(80),
    fee_info VARCHAR(100),
    required_documents TEXT,
    icon_name VARCHAR(60),
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    display_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS service_requests (
    id BIGSERIAL PRIMARY KEY,
    reference_code VARCHAR(40) UNIQUE NOT NULL,
    customer_name VARCHAR(120) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    email VARCHAR(150),
    village_or_area VARCHAR(150),
    service_id BIGINT REFERENCES banking_services(id) ON DELETE SET NULL,
    service_title VARCHAR(150) NOT NULL,
    preferred_date VARCHAR(30),
    preferred_slot VARCHAR(40),
    message TEXT,
    status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    admin_remarks TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS notices (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(180) NOT NULL,
    content TEXT NOT NULL,
    badge VARCHAR(40) NOT NULL DEFAULT 'INFO',
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

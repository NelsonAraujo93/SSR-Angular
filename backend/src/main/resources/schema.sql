CREATE TABLE venue (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255),
    city VARCHAR(255) NOT NULL,
    capacity INT,
    latitude DOUBLE,
    longitude DOUBLE
);

CREATE TABLE event (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    start_date_time TIMESTAMP NOT NULL,
    end_date_time TIMESTAMP,
    city VARCHAR(255) NOT NULL,
    description VARCHAR(2000),
    image_url VARCHAR(500),
    currency VARCHAR(10) DEFAULT 'EUR',
    venue_id UUID REFERENCES venue(id)
);

CREATE TABLE ticket_tier (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DOUBLE NOT NULL,
    available_count INT NOT NULL,
    event_id UUID REFERENCES event(id)
);
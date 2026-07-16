INSERT INTO venue (id, name, address, city, capacity, latitude, longitude) VALUES
('11111111-1111-1111-1111-111111111111', 'Palau Sant Jordi', 'Passeig Olímpic 5-7', 'Barcelona', 17000, 41.3633, 2.1527),
('22222222-2222-2222-2222-222222222222', 'WiZink Center', 'Av. Felipe II', 'Madrid', 15000, 40.4234, -3.6712);

INSERT INTO event (id, title, category, start_date_time, city, description, image_url, currency, venue_id) VALUES
('33333333-3333-3333-3333-333333333333', 'Coldplay - Music of the Spheres', 'MUSIC', '2026-09-15 20:00:00', 'Barcelona', 'Coldplay brings their world tour to Barcelona.', 'https://example.com/coldplay.jpg', 'EUR', '11111111-1111-1111-1111-111111111111'),
('44444444-4444-4444-4444-444444444444', 'ATP Finals', 'SPORTS', '2026-10-02 18:00:00', 'Madrid', 'Top tennis players compete in the season finale.', 'https://example.com/atp.jpg', 'EUR', '22222222-2222-2222-2222-222222222222');

INSERT INTO ticket_tier (id, name, price, available_count, event_id) VALUES
(RANDOM_UUID(), 'General Admission', 65.00, 500, '33333333-3333-3333-3333-333333333333'),
(RANDOM_UUID(), 'VIP', 180.00, 50, '33333333-3333-3333-3333-333333333333'),
(RANDOM_UUID(), 'Court Side', 250.00, 100, '44444444-4444-4444-4444-444444444444');
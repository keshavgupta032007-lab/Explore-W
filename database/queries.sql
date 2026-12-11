USE explore_w_db;
-- DQL: catalogue and group statistics
SELECT category,COUNT(*) AS options,MIN(price) AS cheapest FROM services GROUP BY category;
SELECT category,AVG(price) AS average_price FROM services GROUP BY category HAVING COUNT(*)>=8;
-- Inner join: booking details; left join: include users without bookings
SELECT u.name,b.id,s.name AS service,b.total,b.status FROM bookings b JOIN users u ON b.user_id=u.id JOIN services s ON b.service_id=s.id;
SELECT u.name,COUNT(b.id) AS trips FROM users u LEFT JOIN bookings b ON u.id=b.user_id GROUP BY u.id,u.name;
-- Nested query
SELECT name,price FROM services WHERE price>(SELECT AVG(price) FROM services);
SELECT * FROM user_booking_summary;
SELECT * FROM service_booking_statistics;
SELECT calculate_booking_total(1000,'flights',2,TRUE) AS total; -- 3998
CALL booking_report();
SELECT * FROM booking_logs ORDER BY changed_at DESC;
SHOW INDEX FROM bookings;
EXPLAIN SELECT * FROM bookings WHERE user_id=1 ORDER BY created_at DESC;
-- Safe reversible DML exercise, run as administrator.
START TRANSACTION;
INSERT INTO newsletter_subscribers(email) VALUES('dbms-practical@example.invalid') ON DUPLICATE KEY UPDATE email=VALUES(email);
SELECT * FROM newsletter_subscribers WHERE email='dbms-practical@example.invalid';
ROLLBACK;
-- COMMIT is used by create_booking and cancel_booking. Never update availability independently.
-- DDL examples: schema.sql; DCL examples: grants.sql.

-- Run as database administrator AFTER creating the user and initializing the schema.
-- Create the account first (use your own password):
-- CREATE USER 'explore_w_app'@'127.0.0.1' IDENTIFIED BY 'your-own-password';
GRANT SELECT ON explore_w_db.users TO 'explore_w_app'@'127.0.0.1';
GRANT INSERT (name,email,phone,password_hash), UPDATE (name,email,phone) ON explore_w_db.users TO 'explore_w_app'@'127.0.0.1';
GRANT SELECT ON explore_w_db.services TO 'explore_w_app'@'127.0.0.1';
GRANT SELECT ON explore_w_db.flights TO 'explore_w_app'@'127.0.0.1';
GRANT SELECT ON explore_w_db.hotels TO 'explore_w_app'@'127.0.0.1';
GRANT SELECT ON explore_w_db.trains TO 'explore_w_app'@'127.0.0.1';
GRANT SELECT ON explore_w_db.buses TO 'explore_w_app'@'127.0.0.1';
GRANT SELECT ON explore_w_db.cabs TO 'explore_w_app'@'127.0.0.1';
GRANT SELECT ON explore_w_db.holiday_packages TO 'explore_w_app'@'127.0.0.1';
GRANT SELECT ON explore_w_db.package_highlights TO 'explore_w_app'@'127.0.0.1';
GRANT SELECT ON explore_w_db.availability TO 'explore_w_app'@'127.0.0.1';
GRANT SELECT ON explore_w_db.bookings TO 'explore_w_app'@'127.0.0.1';
GRANT SELECT ON explore_w_db.payments TO 'explore_w_app'@'127.0.0.1';
GRANT SELECT, INSERT, UPDATE, DELETE ON explore_w_db.favorites TO 'explore_w_app'@'127.0.0.1';
GRANT INSERT ON explore_w_db.contact_messages TO 'explore_w_app'@'127.0.0.1';
GRANT INSERT, UPDATE (email), SELECT (email) ON explore_w_db.newsletter_subscribers TO 'explore_w_app'@'127.0.0.1';
GRANT EXECUTE ON PROCEDURE explore_w_db.create_booking TO 'explore_w_app'@'127.0.0.1';
GRANT EXECUTE ON PROCEDURE explore_w_db.cancel_booking TO 'explore_w_app'@'127.0.0.1';
-- DCL example only (do not execute while running the app):
-- REVOKE DELETE ON explore_w_db.favorites FROM 'explore_w_app'@'127.0.0.1';

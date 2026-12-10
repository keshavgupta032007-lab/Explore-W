USE explore_w_db;
CREATE OR REPLACE VIEW user_booking_summary AS SELECT u.id AS user_id,u.name,COUNT(b.id) AS booking_count,COALESCE(SUM(CASE WHEN b.status='Confirmed' THEN b.total ELSE 0 END),0) AS confirmed_total FROM users u LEFT JOIN bookings b ON u.id=b.user_id GROUP BY u.id,u.name;
CREATE OR REPLACE VIEW service_booking_statistics AS SELECT s.id,s.name,s.category,COUNT(b.id) AS booking_count,COALESCE(SUM(CASE WHEN b.status='Confirmed' THEN b.total ELSE 0 END),0) AS revenue FROM services s LEFT JOIN bookings b ON s.id=b.service_id GROUP BY s.id,s.name,s.category;

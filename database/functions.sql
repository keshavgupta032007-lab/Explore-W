USE explore_w_db;
DROP FUNCTION IF EXISTS calculate_booking_total;
DELIMITER //
CREATE FUNCTION calculate_booking_total(p_price DECIMAL(12,2), p_category VARCHAR(20), p_guests INT, p_insurance BOOLEAN)
RETURNS DECIMAL(12,2) DETERMINISTIC NO SQL
RETURN p_price * IF(p_category IN ('hotels','cabs'),1,p_guests) + IF(p_insurance,999*p_guests,0)//
DELIMITER ;

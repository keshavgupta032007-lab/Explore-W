USE explore_w_db;
DROP PROCEDURE IF EXISTS create_booking;
DROP PROCEDURE IF EXISTS cancel_booking;
DROP PROCEDURE IF EXISTS booking_report;
DELIMITER //
CREATE PROCEDURE create_booking(IN p_id CHAR(36), IN p_payment CHAR(36), IN p_user BIGINT UNSIGNED, IN p_service VARCHAR(80), IN p_date DATE, IN p_name VARCHAR(100), IN p_phone VARCHAR(30), IN p_email VARCHAR(254), IN p_guests INT, IN p_requests VARCHAR(1000), IN p_insurance BOOLEAN)
SQL SECURITY DEFINER
BEGIN
 DECLARE v_price DECIMAL(12,2); DECLARE v_total DECIMAL(12,2); DECLARE v_category VARCHAR(20); DECLARE v_remaining INT; DECLARE v_units INT;
 DECLARE EXIT HANDLER FOR SQLEXCEPTION BEGIN ROLLBACK; RESIGNAL; END;
 START TRANSACTION;
 IF p_guests IS NULL OR p_guests NOT BETWEEN 1 AND 6 OR p_date IS NULL OR p_date < CURRENT_DATE() OR p_insurance IS NULL THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Invalid booking details'; END IF;
 SELECT price,category INTO v_price,v_category FROM services WHERE id=p_service FOR UPDATE;
 IF v_category IS NULL THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Service not found'; END IF;
 SET v_units=IF(v_category IN ('hotels','cabs'),1,p_guests);
 SET v_total=calculate_booking_total(v_price,v_category,p_guests,p_insurance);
 INSERT INTO availability(service_id,travel_date,capacity,remaining) VALUES(p_service,p_date,20,20) ON DUPLICATE KEY UPDATE capacity=availability.capacity;
 SELECT remaining INTO v_remaining FROM availability WHERE service_id=p_service AND travel_date=p_date FOR UPDATE;
 IF v_remaining < v_units THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Not enough demo availability'; END IF;
 UPDATE availability SET remaining=remaining-v_units WHERE service_id=p_service AND travel_date=p_date;
 INSERT INTO bookings(id,user_id,service_id,travel_date,passenger_name,phone,email,guests,requests,insurance,unit_price,insurance_amount,total,reserved_units) VALUES(p_id,p_user,p_service,p_date,p_name,p_phone,p_email,p_guests,p_requests,p_insurance,v_price,IF(p_insurance,999*p_guests,0),v_total,v_units);
 INSERT INTO payments(id,booking_id,amount,status) VALUES(p_payment,p_id,v_total,'DemoPaid');
 COMMIT;
END//
CREATE PROCEDURE cancel_booking(IN p_id CHAR(36), IN p_user BIGINT UNSIGNED)
SQL SECURITY DEFINER
BEGIN
 DECLARE v_status VARCHAR(20); DECLARE v_service VARCHAR(80); DECLARE v_date DATE; DECLARE v_units INT;
 DECLARE EXIT HANDLER FOR SQLEXCEPTION BEGIN ROLLBACK; RESIGNAL; END;
 START TRANSACTION;
 SELECT status,service_id,travel_date,reserved_units INTO v_status,v_service,v_date,v_units FROM bookings WHERE id=p_id AND user_id=p_user FOR UPDATE;
 IF v_status IS NULL THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT='Booking not found'; END IF;
 IF v_status='Confirmed' THEN
  UPDATE availability SET remaining=remaining+v_units WHERE service_id=v_service AND travel_date=v_date;
  UPDATE bookings SET status='Cancelled' WHERE id=p_id;
  UPDATE payments SET status='DemoRefunded' WHERE booking_id=p_id;
 END IF;
 COMMIT;
END//
CREATE PROCEDURE booking_report()
READS SQL DATA
BEGIN
 DECLARE done INT DEFAULT 0; DECLARE v_id CHAR(36); DECLARE v_total DECIMAL(12,2); DECLARE v_status VARCHAR(20);
 DECLARE cur CURSOR FOR SELECT id,total,status FROM bookings ORDER BY created_at,id;
 DECLARE CONTINUE HANDLER FOR NOT FOUND SET done=1;
 DROP TEMPORARY TABLE IF EXISTS report_rows;
 CREATE TEMPORARY TABLE report_rows(id CHAR(36), total DECIMAL(12,2), status VARCHAR(20));
 OPEN cur;
 report_loop: LOOP
  FETCH cur INTO v_id,v_total,v_status;
  IF done=1 THEN LEAVE report_loop; END IF;
  INSERT INTO report_rows VALUES(v_id,v_total,v_status);
 END LOOP;
 CLOSE cur;
 SELECT * FROM report_rows;
 DROP TEMPORARY TABLE report_rows;
END//
DELIMITER ;

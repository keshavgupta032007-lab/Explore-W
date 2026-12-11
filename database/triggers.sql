USE explore_w_db;
DROP TRIGGER IF EXISTS booking_created;
DROP TRIGGER IF EXISTS booking_status_audit;
DELIMITER //
CREATE TRIGGER booking_created AFTER INSERT ON bookings FOR EACH ROW
BEGIN
 INSERT INTO booking_logs(booking_id,old_status,new_status) VALUES(NEW.id,NULL,NEW.status);
END//
CREATE TRIGGER booking_status_audit AFTER UPDATE ON bookings FOR EACH ROW
BEGIN
 IF OLD.status <> NEW.status THEN
  INSERT INTO booking_logs(booking_id,old_status,new_status) VALUES(NEW.id,OLD.status,NEW.status);
 END IF;
END//
DELIMITER ;

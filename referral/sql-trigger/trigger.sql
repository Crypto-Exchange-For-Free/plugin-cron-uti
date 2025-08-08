DELIMITER //

CREATE TRIGGER referral_after_distribution_update
AFTER UPDATE ON `referral_production`.`distribution`
FOR EACH ROW
BEGIN
  DECLARE total DECIMAL(34, 18);
  DECLARE account_exists INT;

  -- Check if the status is changed to 'finished'
  IF NEW.status = 'finished' AND OLD.status != 'finished' THEN
    -- Ensure commission_rate and referral_rate are between 0 and 1
    IF NEW.commission_rate < 0 OR NEW.commission_rate > 1 OR NEW.referral_rate < 0 OR NEW.referral_rate > 1 THEN
      SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Invalid commission_rate or referral_rate. Values must be between 0 and 1.';
    ELSE
      -- Calculate the total
      SET total = NEW.trade_value * NEW.commission_rate * NEW.referral_rate;

      -- Insert the reward history
      INSERT INTO reward_history (distribution_id, main_id, currency_id, amount)
      VALUES (NEW.id, NEW.main_id, NEW.trade_currency, total);

      -- Check if the account exists
      SELECT COUNT(*) INTO account_exists
      FROM `peatio_production`.`accounts`
      WHERE `currency_id` = NEW.trade_currency AND `member_id` = NEW.main_id;

      -- If account does not exist, create a new account
      IF account_exists = 0 THEN
        INSERT INTO `peatio_production`.`accounts` (member_id, currency_id, balance, locked, created_at, updated_at)
        VALUES (NEW.main_id, NEW.trade_currency, total, 0, NOW(), NOW());
      ELSE
        -- If account exists, update the balance
        UPDATE `peatio_production`.`accounts`
        SET `balance` = `balance` + total
        WHERE `currency_id` = NEW.trade_currency AND `member_id` = NEW.main_id;
      END IF;
    END IF;
  END IF;
END //

DELIMITER ;

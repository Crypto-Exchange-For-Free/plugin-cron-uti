CREATE TABLE `user_task` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `uid` VARCHAR(255) NOT NULL,
    `chat_id` VARCHAR(255) NOT NULL,
    `discord_username` VARCHAR(255)  NULL,
    `x_username` VARCHAR(255)  NULL,
    `task_progress` INT NOT NULL DEFAULT 0, 
    `is_done` TINYINT NOT NULL DEFAULT 0,
    PRIMARY KEY (`id`),
    UNIQUE (`uid`),          
    UNIQUE (`chat_id`)     
);


CREATE TABLE `daily_claims` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `user_task_id` BIGINT NOT NULL,
    `claim_number` VARCHAR(255) NOT NULL UNIQUE,
    `is_active` TINYINT NOT NULL DEFAULT 1,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE (`user_task_id`, `created_at`)
);

CREATE TABLE `winner` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `user_task_id` VARCHAR(255) NOT NULL,
    `claim_number` VARCHAR(255) NOT NULL,
    `is_paid` TINYINT NOT NULL DEFAULT 0,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE (`user_task_id`, `claim_number`)
);

CREATE TABLE `paid_history` (
    `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    `user_task_id` VARCHAR(255) NOT NULL,
    `trid` VARCHAR(255) NOT NULL,
    `amount` DECIMAL(8, 2) NOT NULL,
    `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

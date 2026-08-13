CREATE TABLE IF NOT EXISTS `leads` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `name` text NOT NULL,
  `email` text NOT NULL,
  `company` text DEFAULT '' NOT NULL,
  `need` text NOT NULL,
  `budget` text NOT NULL,
  `timeline` text NOT NULL,
  `language` text DEFAULT 'en' NOT NULL,
  `status` text DEFAULT 'new' NOT NULL,
  `created_at` text NOT NULL
);
CREATE INDEX IF NOT EXISTS `idx_leads_created_at` ON `leads` (`created_at`);
CREATE INDEX IF NOT EXISTS `idx_leads_status` ON `leads` (`status`);

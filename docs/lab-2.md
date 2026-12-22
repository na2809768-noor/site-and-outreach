# Lab 2: count visitors honestly

Notes for chapters 4.4 to 4.11.

- Neon project name, region and the two branch names (never a connection string):
  Project: db-neon
  Region: AWS Asia Pacific 1 (Singapore)
  Branches: production, dev

- The database-down result, in words:
  Doctor correctly reported that the database refused the password.

- The fixture result:
  Loaded lab2 fixtures into dev. The views table contained 158 rows.
  Production seed was refused, and production remained empty.

- The views table:
  Columns: id, at, path, referrer_host, visitor, device.
  visitor is a hash.

- Verification:
  Phase 1 passed all 6 checks.
  Phase 2 passed all 5 checks.
  .env.local is ignored by Git.
  Production migration completed successfully.
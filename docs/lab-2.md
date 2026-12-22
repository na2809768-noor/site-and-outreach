# Lab 2: count visitors honestly

Notes for chapters 4.4 to 4.11.

- Neon project name, region and the two branch names (never a connection string):
Project: my-neon-project
Region: AWS Asia Pacific 1 (Singapore) 
Branches: production, dev
- The database-down result, in words:
- The fixture result:
- Reflection:
  When the database was unavailable, the view handler still returned 204 and logged one error. This confirmed that tracking failures do not interrupt the visitor experience.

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
## Chapter 4.7: Build the bot filter, with tests

- Filter test result:
  10 passed, 1 skipped, 0 failed.

- Fixture result:
  9 people out of 32 requests.

- Practical verification:
  - Googlebot request: 204 response, 0 views, robot count increased by 1.
  - Human request: 204 response, 1 view stored.
  - Prefetch request: 204 response, 0 views, prefetch count increased by 1.
  - Googlebot with prefetch: prefetch count increased by 1, robot count unchanged.

- Reflection:
  Script-running automated visitors that pretend to be normal people can still be counted as people. For example, a monitoring service can use a normal Chrome user-agent and run the page script without any human action. I will use human-action checks in Module 5 to reduce these false counts.

  Someone could still guess a weak owner secret by trying many combinations. I would add rate limiting to slow down repeated failed login attempts. 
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
  Some automated requests can imitate normal browser requests and may still be counted as people. I will be transparent about this limitation and improve visitor tracking in Module 5.

- Filter reasons:
  - owner: Requests carrying a valid owner session cookie are not counted.
  - head: HEAD requests are not counted because they do not request a page body.
  - prefetch: Browser prefetch requests are not counted.
  - empty-agent: Requests with a missing or empty User-Agent are not counted.
  - robot: Requests identified as robots by the isbot package are not counted. 
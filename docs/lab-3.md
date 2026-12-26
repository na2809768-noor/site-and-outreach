# Lab 3: proposal pages

Notes for chapters 5.4 to 5.9.

### Visible time and section tracking

- When the database was down, /p/demo rendered normally.
- The real proposal link showed the "try again in a minute" error page with status 500 in under 5 seconds.
- An opened event still returned 204 No Content, and the terminal logged one safe-write failure.
**Reflection:** A shorter interval gives the dashboard more frequent updates, but increases database writes. A longer interval reduces database load but makes updates less frequent.

I chose a 20-second interval to collect useful reading data without creating excessive database writes. 
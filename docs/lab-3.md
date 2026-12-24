# Lab 3: proposal pages

Notes for chapters 5.4 to 5.9.

### Visible time and section tracking

- The database-down result for proposals is handled safely.
- The final beacon request appeared in Network when I switched tabs and returned 204 No Content.
- The cap test checks that no heartbeats are sent after 30 minutes of visible time.
- Heartbeat interval: 20 seconds.
- Visible-time cap: 30 minutes.
- Heartbeat budget: (30 × 60) / 20 = 90 regular heartbeats per visit.

**Reflection:** A shorter interval gives the dashboard more frequent updates, but increases database writes. A longer interval reduces database load but makes updates less frequent.

I chose a 20-second interval to collect useful reading data without creating excessive database writes.
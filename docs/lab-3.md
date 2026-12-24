# Lab 3: proposal pages

Notes for chapters 5.4 to 5.9.

- The database-down result for proposals, in words:
- The flush and the cap:
- The heartbeat budget: (cap in seconds) / (interval in seconds) =

### Visible time and section tracking

- The beacon request appeared in the Network tab when I switched tabs. It sent the final heartbeat using `sendBeacon`.
- The cap test checks that no more heartbeats are sent after the maximum visible-time limit.
- My heartbeat interval is 20 seconds and my cap is 30 minutes, so one visit sends at most 90 regular heartbeats.
- I chose a 20-second interval to collect useful reading data without creating excessive database writes.

**Reflection:** A shorter interval gives the dashboard more frequent updates, but it increases database writes. A longer interval reduces database load but makes updates less frequent.
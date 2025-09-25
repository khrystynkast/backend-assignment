# Content of Project
* [General Info](#general-Info)  
* [Setup Instructions](#setup-instructions)
* [Architecture Overview](#architecture-overview)
* [Testing Instructions](#testing-instructions)
* [Assumptions Made](#assumptions-made)

## General info
<details>
<summary>Click here to see general information about <b>Project</b></summary>

This project is a backend assignment focused on designing a **fault‑tolerant system**.  
The goal is to demonstrate the ability to build a reliable, scalable, and robust backend service that can handle failures gracefully without data loss.  

Key aspects:
- Event‑driven architecture
- Asynchronous task processing
- Retry mechanism with exponential backoff + jitter
- Dead Letter Queue (DLQ) for failed tasks
- Logging to file (simulating AWS CloudWatch)

Technologies used:
- **Node.js / TypeScript**
- **Express.js** for API endpoints
- **In‑memory Queue + DLQ** (simulating AWS SQS)
- **File logging** (simulating AWS CloudWatch)
</details>

## Setup Instructions
1. Clone the repository:
```
git clone 
cd backend-assignment
```

2. Install dependencies:
```
npm install
```

3. Start the server:
```
npx ts-node src/server.ts
```

4. The server will be available at:
    http://localhost:3000
---

## Architecture Overview

This project simulates a **fault‑tolerant event‑driven system**:
```
Client → POST /tasks → Queue → Worker → Retry (exponential backoff + jitter) → DLQ → Logs
```

* **API (Express)**: accepts tasks via ```POST /tasks```
* **Queue**: in‑memory queue for tasks
* **Worker**: processes tasks, simulates 30% random failures
* **Retry**: exponential backoff with jitter, max 2 attempts
* **DLQ**: failed tasks after retries are stored here
* **Logs**: all events are written to ```dlq/logs.txt```(CloudWatch simulation)
---

## Testing Instructions

1. **Submit a task**:
```
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"taskId":"t1","payload":{"foo":"bar"}}'
```
Response:
```
{"message":"Task accepted","taskId":"t1"}
```
2. **Check DLQ**
```
curl http://localhost:3000/dlq
```

* If empty → []
* If failed tasks exist → JSON array with ```taskId```, ```payload```, ```attempts```

3. **Check logs:**
Open ```dlq/logs.txt``` to see enqueue, processing, retries, and DLQ events.

## Assumptions Made

* Implemented locally with **Node.js**  + **Express**, not AWS (allowed by assignment).
* **DLQ** is in‑memory, not SQS.
* **Logs** are written to a file (```dlq/logs.txt```) instead of CloudWatch.
* **Retry** logic is custom (exponential backoff + jitter).
* Deployment to Heroku or AWS is optional; this version runs locally.

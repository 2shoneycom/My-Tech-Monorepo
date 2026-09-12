---
id: ticketingMaster
title: Ticketing Master
description: A ticketing platform project focused on surviving queue overload
thumbnail: /images/ticketing_1.png
date: 'September 10, 2026'
featured: true
---
## Links
- GitHub: [Ticketing Master](https://github.com/MLP-Ticketing-Master/ticketingMaster)

<br><br>

## 🖥️ Project overview
A team project built during the Multicampus × Hyundai Ezwel Java Full-Stack Developer Academy (cohort 7) — a ticketing platform focused on the technical side of surviving a queue-overload situation.
<img width="1000" alt="Ticketing Master" src="https://github.com/user-attachments/assets/d77d36d0-8849-47f0-b344-8df2d7ade90c" /> 

<br>

<h3>
🏷️ An esports ticket-booking platform built on a Redis queue and optimistic locking
</h3>

<br>

<blockquote>

📅 <b>Development period</b>: 2026.04.22 – 2026.06.24

👥 <b>Team size</b>: 3 (Full Stack)

🚀 <b>Deployment</b>: AWS EC2 · Docker Compose

🔗 <b>Deployed URL</b>: Retired (bootcamp period only) · see the demos below instead

</blockquote>

<br>

### ✔️ Core challenges

| Problem | Description |
|------|------|
| Traffic spike | Thousands of concurrent connections right after opening |
| Duplicate seat bookings | Simultaneous requests for the same seat |
| Drop-off mid-payment | Seats held hostage by failed or abandoned payments |
| Rising read traffic | Repeated polling from people hunting for cancellations |

<br>

### ✔️ Core design

| Design area | What we did |
|----------|----------|
| **Large-scale traffic control** | A `Redis Sorted Set` queue with periodic admission batches |
| **Seat concurrency control** | `@Version`-based optimistic locking to prevent duplicate bookings |
| **Payment consistency** | Idempotency handling + compensating transactions |
| **Performance testing & tuning** | `k6` · `Grafana`, bottleneck analysis and optimization |

<details>
<summary><b>See detailed design</b></summary>

#### ① Large-scale traffic control
- Absorbed the traffic spike right after opening with a Redis Sorted Set–based queue
- Controlled server load by admitting users in periodic batches

#### ② Seat concurrency control
- Optimistic locking via `@Version` to handle simultaneous requests for the same seat
- Prevents duplicate bookings and keeps data consistent

#### ③ Payment consistency
- Payment idempotency plus compensating transactions
- Keeps seat and booking data consistent through payment success, failure, or drop-off

#### ④ Performance testing & tuning
- Load-tested with `k6` and `Grafana`
- Improved throughput and response time through bottleneck analysis and tuning

</details>

<br>

### 👥 Team

| <img width="100" height="110" alt="Open Peeps - Avatar (4)" src="https://github.com/user-attachments/assets/dcd7cf4b-3907-4f8b-a2ef-3bc65ccd210c" /> | <img width="100" height="110" alt="Open Peeps - Avatar (1)" src="https://github.com/user-attachments/assets/90b47aa5-f40d-4ee4-8937-90f43cb4e645" /> | <img width="100" height="110" alt="Open Peeps - Avatar (3)" src="https://github.com/user-attachments/assets/f3ab6fe6-1249-4d90-b32a-dd61a87f41d6" /> |
| :--------------------------------------------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------------------------------------------: |
|                                                                     **Sean Lee (Team Lead)**                                                                     |                                                                     **김소강 (PM)**                                                                     |                                                                        **이지원**                                                                       |
|                                               Event · Match · Booking<br>Built the LCK seed data<br>Built the main and detail-page UI                                               |                                        Project lead<br>ERD & API design<br>Queue · Seat · Payment<br>Performance tuning & load testing                                       |                                                       Built the design system<br>Shared UI & layout<br>Auth & admin features                                                      |
|                                                    **BE** █████░░░░░ 50%<br>**FE** █████░░░░░ 50%                                                    |                                                    **BE** ████████░░ 80%<br>**FE** ██░░░░░░░░ 20%                                                    |                                                    **BE** ██░░░░░░░░ 20%<br>**FE** ████████░░ 80%                                                    |
|                                                        [GitHub](https://github.com/2shoneycom)                                                       |                                                        [GitHub](https://github.com/cherry2766)                                                       |                                                        [GitHub](https://github.com/Koalaman0)                                                        |


<br><br><br>

## 🛠️ Tech stack

### Backend
![Java](https://img.shields.io/badge/Java_21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot_3.5-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![Oracle](https://img.shields.io/badge/Oracle_Database-F80000?style=for-the-badge&logo=oracle&logoColor=white)
![Flyway](https://img.shields.io/badge/Flyway-CC0200?style=for-the-badge&logo=flyway&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)

### Frontend
![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)

### Infrastructure
![Nginx](https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white)
![Docker Compose](https://img.shields.io/badge/Docker_Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![AWS EC2](https://img.shields.io/badge/AWS_EC2-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

### External Service
![Toss Payments](https://img.shields.io/badge/Toss_Payments-0064FF?style=for-the-badge&logoColor=white)


<br><br><br>

## 🏗️ System architecture

<img width="1000" alt="System architecture" src="https://github.com/user-attachments/assets/72583b66-d914-45c8-9c5c-fd41f05058bc" /> <br>

- React frontend — served as static files by Nginx (not run as its own server)
- Nginx — static file serving + `/api` reverse proxy (plus a response cache for seat lookups)
- Spring Boot — API server (monolithic)
- Redis — the queue (Sorted Set) + JWT refresh tokens
- Oracle — primary data store (JPA, optimistic locking on seats)
- Toss Payments — external payment integration
- Everything runs all-in-one on a single EC2 instance via Docker Compose

<br><br><br><br>


## 🔄 CI/CD


<img width="1000" alt="CI/CD pipeline" src="https://github.com/user-attachments/assets/7eb30c1f-fb66-40ac-9924-0392679f603c" /> <br>

- CI (verification) — runs on every push/PR to develop/main
     - Backend build + tests (Testcontainers)
     - Frontend build
- CD (deploy) — auto-deploys only when main is merged/pushed to (SSH → redeploy on EC2)

<br><br><br><br>

## 🧩 ERD

<img width="1000" alt="ERD diagram" src="https://github.com/user-attachments/assets/f9a8c4e3-beb3-488d-abba-8c9e173290ea" />

<br><br><br><br>

## 📖 API spec
| **Auth API** | **User / Event API** |
|---|---|
| <img width="470" height="411" alt="Screenshot 2026-06-19 142004" src="https://github.com/user-attachments/assets/80b7f810-4f7b-4d53-88cf-7d10d5be1dfc" /> | <img width="470" height="411" alt="Screenshot 2026-06-19 142014" src="https://github.com/user-attachments/assets/65312044-7b47-42ea-9fab-fbf107720a59" /> |

| **Seat / Queue API** | **Booking / Payment API** |
|---|---|
| <img width="470" height="411" alt="Screenshot 2026-06-19 142023" src="https://github.com/user-attachments/assets/48c4d50e-f38e-47a3-a362-18b75713d6c7" /> | <img width="470" height="411" alt="Screenshot 2026-06-19 142029" src="https://github.com/user-attachments/assets/93d9e730-d4be-4d88-9fa5-196d64a647f4" /> | 

<br><br><br><br>

## 🎬 Feature demos

| **Login / sign-up** | **Event filter** |
|---|---|
| <img width="400" height="250" alt="login" src="https://github.com/user-attachments/assets/329c99bc-6795-4c87-b123-35d72313e081" /> | <img width="400" height="250" alt="filter" src="https://github.com/user-attachments/assets/46438b3c-8608-458d-aebb-517c9f8bdcf1" /> |

| **Entering the queue** | **Seat selection & hold** |
|---|---|
| <img width="400" height="250" alt="queue" src="https://github.com/user-attachments/assets/235c8529-f9cd-4fb9-9f8e-d108a456197f" />| <img width="400" height="250" alt="seat selection" src="https://github.com/user-attachments/assets/12a0cbcc-3045-41dd-98bb-47272e48ee4c" /> |

| **Payment (Toss Payments)** | **Booking history / cancellation** |
|---|---|
| <img width="400" height="250" alt="Toss payment" src="https://github.com/user-attachments/assets/7e470050-26a6-4449-8e5d-50934737b76e" /> | <img width="400" height="250" alt="booking cancellation" src="https://github.com/user-attachments/assets/6ebbcbdd-40d1-4d68-a7c8-90de1b8c4797" /> |

| **Admin page** | **Password recovery** |
|---|---|
| <img width="400" height="250" alt="admin page" src="https://github.com/user-attachments/assets/48c84191-1e12-4a12-87f1-153c7248e6dc" /> | <img width="400" height="250" alt="password recovery" src="https://github.com/user-attachments/assets/b7c750b0-8a9a-4a35-9fe4-ae467f5f7a5a" /> |

<br><br><br><br>

## ⚙️ Key implementation details

| Feature | Implementation |
|--------|--------|
| Queue | A Redis Sorted Set queue spreads out traffic right after opening |
| Seat locking | `@Version` optimistic locking prevents duplicate bookings on the same seat |
| Payment consistency | Idempotency handling plus compensating transactions keep data consistent |
| Auto-recovery | An expiry scheduler automatically releases unpaid seats |

<br><br><br>

## 📈 Performance tuning & load testing

### Test scenarios

| Scenario | What it verifies | Result |
|----------|----------|----------|
| A. Seat concurrency | 1,000 concurrent requests for a popular seat | 0 duplicate bookings |
| B. Queue spike | Verifying entry traffic at 5,000 RPS | Bottleneck analysis & tuning |
| C. End-to-end payment | Consistency across hold → booking → payment | payment = booking = seat, all matching |
| D. Queue ON/OFF | Verifying the effect of the queue | 59% drop in p95 for reserve |
| E. Seat lookups | Handling repeated read traffic | Bottleneck analysis & tuning |
| F. Lock stress test | 4,000 concurrent requests for 1 seat | 1 success · 0 duplicates |

<br>

### Local environment tuning

| Bottleneck | Fix applied | Before | After |
|----------|----------|----------|----------|
| Queue entry | Redis-only + batch insert | 595/s · p95 18.4s | 1065/s · p95 9.2s |
| Seat lookup | Caffeine cache (TTL 2s) | p95 4.79s | p95 883ms |
| Lock stress | Kept optimistic locking | 0 duplicates | 0 duplicates |

<br>

### Verified on AWS

| Bottleneck | Fix applied | Before | After |
|----------|----------|----------|----------|
| Seat lookup | Nginx response cache (3s) | 300 RPS · p95 5.89s | 3000 RPS · p95 62ms |
| Backend CPU | Offloaded via the response cache | 150% saturated | Stable |
| Error rate | Response cache applied | 12.64% | 0% |

<br>

### 🏆 Final results

| Metric | Result |
|------|------|
| 🚀 Throughput | Queue entry **1.8x** (595/s → 1065/s)<br>Seat lookups **10x** (300 → 3000 RPS) |
| ⚡ Latency | Seat lookups **5x faster** (4.79s → 883ms)<br>Seat lookups on AWS **95x faster** (5.89s → 62ms) |
| 🔒 Consistency | **Verified 4,000 concurrent requests for 1 seat**<br>0 duplicate bookings · 0 5xx errors |

<br><br><br>

## 🧯 Troubleshooting

### 🎫 Couldn't rebook a canceled seat

| | |
|--------|--------|
| Problem | Rebooking the same seat after canceling threw an error |
| Cause | The BookingSeat UNIQUE constraint treated canceled bookings as duplicates too |
| Fix | Dropped the UNIQUE constraint → switched to a Seat.status + `@Version` approach |

<br>

### 💳 Couldn't recover a booking after abandoning payment mid-flow

| | |
|--------|--------|
| Problem | Couldn't recover a booking left in progress after leaving the payment page |
| Cause | No API existed to look up or recover PENDING bookings |
| Fix | Built a PENDING-booking lookup API and payment-recovery logic |


<br><br><br><br>


## 📁 Folder structure

```
ticketingMaster/
├── backend/                             
│   └── src/
│       ├── main/
│       │   ├── java/com/ticketmaster/backend/
│       │   │   ├── admin/               
│       │   │   │   ├── booking/
│       │   │   │   ├── event/
│       │   │   │   ├── match/
│       │   │   │   ├── seat/
│       │   │   │   ├── seatgrade/
│       │   │   │   ├── section/
│       │   │   │   └── team/
│       │   │   ├── domain/           
│       │   │   │   ├── auth/
│       │   │   │   ├── booking/
│       │   │   │   ├── event/
│       │   │   │   ├── match/
│       │   │   │   ├── payment/
│       │   │   │   ├── queue/        
│       │   │   │   ├── seat/          
│       │   │   │   ├── team/
│       │   │   │   └── user/
│       │   │   └── global/              
│       │   │       ├── common/
│       │   │       ├── config/
│       │   │       ├── exception/
│       │   │       ├── security/         
│       │   │       └── util/
│       │   └── resources/
│       │       ├── db/
│       │       │   ├── migration/       
│       │       │   └── seed-loadtest.sql
│       │       ├── application.yaml
│       │       ├── application-prod.yaml
│       │       └── application-loadtest.yaml
│       └── test/
├── frontend/                            
│   └── src/
│       ├── components/                  
│       ├── pages/                  
│       ├── store/                       
│       ├── api/                         
│       └── types/                       
├── loadtest/                             
└── docker-compose.yml                    
```

<br><br><br><br>


## 🤝 Team culture

### ✔️ Kanban-based sprints

<img width="1000" alt="Screenshot 2026-06-19 174337" src="https://github.com/user-attachments/assets/114f3e4b-b92b-4c88-9c65-11693671b9ec" />

<br><br>

### ✔️ Daily standups & code review
- Shared progress in a daily standup meeting
- PR-based code review to keep quality in check
- Meeting notes and technical docs kept in Notion

<img width="1000" alt="Screenshot 2026-06-19 174703" src="https://github.com/user-attachments/assets/c4e839d1-a95d-41c1-ab83-fc7924bc9e80" /> <br>

<br><br>

## 🚀 Running it locally

### Prerequisites
- Docker / Docker Compose
- JDK 21
- Node.js 20+

### 1. Clone the repo and set up environment variables

    git clone https://github.com/MLP-Ticketing-Master/ticketingMaster.git
    cd ticketingMaster

Set the DB account, JWT secret, mail, and Toss keys in a root-level `.env` file.

### 2. Start the infrastructure (Oracle + Redis)

    docker compose up -d

- Oracle: `localhost:1522` (FREEPDB1)
- Redis: `localhost:6380`

### 3. Run the backend (Spring Boot)

    cd backend
    ./gradlew bootRun

- API server: http://localhost:8080
- Swagger UI: http://localhost:8080/swagger-ui.html

### 4. Run the frontend (Vite)

    cd frontend
    npm install
    npm run dev

- Web: http://localhost:5173

### Run everything with Docker (production setup)
Brings up the frontend, backend, Oracle, and Redis together.

    docker compose -f docker-compose.prod.yml up -d --build

- Web: http://localhost (Nginx proxies `/api` to the backend)

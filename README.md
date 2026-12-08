# MediSlot – SET B

## Setup
1. Install Node.js, MongoDB Community Server, and Git.
2. Copy `backend/.env.example` to `backend/.env` and set MONGO_URI and JWT_SECRET.
3. In one terminal:
   ```bash
   cd backend
   npm install
   npm run seed
   npm start
   ```
4. In another terminal:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
5. Open the Vite URL shown in the terminal.

Create a doctor account by registering a patient first, then change that user's role to `doctor` in MongoDB Compass. Seed script creates doctors.

## Richardson Maturity Model
This API reaches Level 2: it uses HTTP methods (GET, POST, PATCH), resource-based URLs, and meaningful HTTP status codes. It does not implement hypermedia controls, so it does not reach Level 3.

## Performance measurements (fill with your actual build output)
| Build | Main JS bundle size |
|---|---:|
| Before lazy loading | Record actual value |
| After lazy loading | Record actual value |

## Cache measurements (fill with actual Postman results)
| Request | MISS 1 | MISS 2 | MISS 3 | Average |
|---|---:|---:|---:|---:|
| X-Cache: MISS | | | | |
| X-Cache: HIT | | | | |

Interpretation: HIT responses should generally be faster because the doctor list is served from memory rather than MongoDB.

## Scaling analysis
With three backend instances, each instance has its own node-cache, so invalidation on one instance does not clear the others. Replace it with shared Redis.
An in-process EventEmitter only reaches listeners inside the instance that emitted it; use a shared queue/broker such as RabbitMQ, Redis Streams, or Kafka with durable workers.
Two instances can both pass a read-then-write slot check at nearly the same time. Use a database-enforced uniqueness strategy/transaction or atomic reservation mechanism, and handle duplicate-key conflicts.
Stateless API instances should keep session/cache/queue state outside the process so any instance can serve any request.

## Screenshots/report checklist
Add screenshots for: appointment cards and filters; POST 201; duplicate-slot 409; build chunk; Slow 3G lazy chunk; cache MISS/HIT headers; async reminder log order; saved Appointment in MongoDB Compass.

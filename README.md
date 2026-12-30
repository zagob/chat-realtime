# chat-realtime

Private chat rooms for two people that delete themselves after 10 minutes. No sign-up: create a room, share the link and talk.

## Features

- Rooms limited to two people
- Messages delivered in real time
- Countdown to the room's expiry, visible to both people
- "Destroy now" button that deletes the messages and sends everyone out
- Random anonymous username, kept in the browser

## How it works

- **Expiry:** each room is a Redis key with a 10-minute time to live. Messages expire together with the room.
- **Access:** on entering a room, `src/proxy.ts` gives the visitor a token in an HTTP-only cookie. Once two tokens are registered, new visitors are turned away. The API checks the token on every message request.
- **Real time:** new messages and room deletion are sent through Upstash Realtime.
- **Types:** the API is written in Elysia inside a Next.js route, and Eden gives the client its types from end to end.

Messages are not end-to-end encrypted. They are stored as text in Redis until the room expires.

## Built with

Next.js 16, React 19, TypeScript, Elysia, Eden, Upstash Redis, Upstash Realtime, TanStack Query, Zod and Tailwind CSS 4.

## Running locally

You need Node.js and an [Upstash Redis](https://upstash.com) database.

1. Clone the project and install the dependencies:

   ```bash
   git clone https://github.com/zagob/chat-realtime.git
   cd chat-realtime
   npm install
   ```

2. Create a `.env` file with the values from the Upstash console:

   ```env
   UPSTASH_REDIS_REST_URL=""
   UPSTASH_REDIS_REST_TOKEN=""
   ```

3. Run the app:

   ```bash
   npm run dev
   ```

Open http://localhost:3000.

The API client in `src/lib/client.ts` points to `localhost:3000`. Change it to your domain before deploying.


FROM oven/bun:latest

WORKDIR /app

COPY package.json bun.lockb* tsconfig.json ./
RUN bun install

COPY . .

RUN bun run tsc

ENV PORT=4000

CMD sleep 5 && bun run dev

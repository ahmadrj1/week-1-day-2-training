# TypeScript Day 2 — Practice Project

One file per topic, matching the lecture doc. Each `.ts` file is
independent and runnable on its own.

```
ts-day2-project/
├── tsconfig.json
├── src/
│   ├── 01-variables-types.ts
│   ├── 02-objects.ts
│   ├── 03-arrays.ts
│   ├── 04-loops.ts
│   ├── 05-functions.ts
│   ├── 06-destructuring-spread.ts
│   └── 07-object-methods.ts
└── dist/                # created after compiling — compiled .js output
```

## 1. One-time setup

Install TypeScript globally (skip if already installed):

```bash
npm install -g typescript
```

Check it installed correctly:

```bash
tsc -v
```

## 2. Compile

From inside the `ts-day2-project` folder, just run:

```bash
tsc
```

This reads `tsconfig.json` automatically and compiles every file in
`src/` into plain JavaScript inside `dist/`.

## 3. Run a specific topic

```bash
node dist/01-variables-types.js
node dist/02-objects.js
node dist/03-arrays.js
node dist/04-loops.js
node dist/05-functions.js
node dist/06-destructuring-spread.js
node dist/07-object-methods.js
```
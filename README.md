# sharp-result-type

> Typed, zero-dependency TypeScript helper library for result type (38a562).

## Overview

A strongly-typed, tree-shakeable collection of `result-type` helpers (`v1.8.0`) targeting `ES2023` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@schaefer-hq/sharp-result-type";

const batches = chunk(["beacon", "cache", "alpha"], 3);
const cleaned = compact(["beacon", null, "cache", undefined]);
const tags = unique(["beacon", "beacon", "alpha"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

BSD-3-Clause © 2026 schaefer-hq

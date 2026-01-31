# Event Loop

## Instruction

Predict the output of this [code snippet](./snippet.ts)

## Solution

```
A
G
C
F
E
B
D
```

Synchronous code runs first

- `A`
- `G`

Then microtasks

- `Promise.then` → `C`
- `queueMicrotask` → `F`
- `chained .then()` → `E`

Then macrotasks (timers)

- first `setTimeout` → `B`
- nested `setTimeout` → `D`

### Summary

JavaScript runs synchronous code first, then drains the microtask queue, and only after that processes microtasks like `setTimeout`.

### Why would `queueMicrotask` → `F` run first before the chained `.then()` → `E`?

Because microtasks run in FIFO, and `F` was already in the microtask queue before `E` even existed.

Microsotasks start draining. While running `C`, you finish the first `.then`, so the promise chain resolves and only now Node/browser queues the next `.then` callback (`E`) as a new microtask, appended to the end.

`queueMicrotask(F)` is queued during the sync phase, but the chained `.then(E)` is only enqueued after the previous `.then(C)` resolves—so FIFO makes `F` run first.

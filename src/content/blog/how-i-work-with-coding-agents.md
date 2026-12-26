---
title: "How I work with coding agents"
description: "My agent workflow on OddSmith: three roles with least-privilege permissions, TDD as the gate, and what a generated first version taught me about verification."
pubDate: 2026-12-26
tags: [ai, agents, tdd, workflow, oddsmith]
---

Every developer I know uses AI to write code. Listing the tools on a CV says nothing — Copilot, Claude, whatever. The interesting question is *how*: what you delegate, what you constrain, and how you decide the output is correct.

This is the workflow I actually use. It's not theoretical: the agent definitions are versioned in a public repo, and the project they built has a devlog you can read from the first commit.

## The version that worked until it didn't

The first version of [OddSmith](https://github.com/luismontoto/OddSmith) was generated with AI in one sitting. It worked. It calculated expected damage, it looked right, and I shipped it to myself proudly.

Then it didn't. It couldn't represent "no save available". The sequence logic depended on comparing each step's *name* against a string. The model was wrong in ways the UI hid, and no amount of regenerating fixed it, because the problem wasn't the code — it was the design.

I [rewrote it with TDD](/blog/odd-probability), starting from the smallest true thing: the probability of beating a threshold on a d6. That experience set the rule I still follow: **AI can write the code, but the design and the verdict are mine.**

## Three agents, three jobs

On OddSmith I don't use one general-purpose assistant. I use three agents with separated roles and least-privilege permissions, defined in [`.opencode/agents/`](https://github.com/luismontoto/OddSmith/tree/main/.opencode/agents):

- **tester** — writes and runs tests. It can read anything, but it can only edit files under `test/`. And its instructions are explicit: report bugs, *do not fix them*.
- **implementer** — executes confirmed changes. It doesn't explore options, doesn't review, doesn't suggest alternatives. If something is ambiguous, it stops and reports back instead of guessing.
- **reviewer** — read-only. It reviews correctness, edge cases and conventions, and reports findings by severity. It cannot edit a single file.

The most important line in the whole setup is the tester's restriction. **A test that can be edited to make itself pass is not a test.** When a test fails, the tester reports the bug and the implementer fixes the code — never the other way around. If one agent could both write the test and change the implementation, the loop would collapse into "make the green checkmark appear", which is exactly the failure mode of the generated first version.

The reviewer being read-only is the same idea: feedback and action are different jobs, and a human decides which findings to act on.

## What I keep for myself

The agents write most of the code. I keep three things:

1. **The domain design.** What a `Step` is, how sequences compose, where the boundaries sit. [When Lethal Hits broke my original model](/blog/six_change_rules), no agent was going to notice that the abstraction itself was wrong. That decision was mine.
2. **The test data.** In the same post I wrote about how choosing a 4+ wound threshold would have made two different implementations produce identical results — a test that passes without distinguishing anything. Picking values that *discriminate* is design work, not generation work.
3. **The final review.** The reviewer agent gives me a first pass; I read the diff before anything is committed.

## Three gates, not one

Here's a small story that explains my verification setup. While implementing Sustained Hits, I had a typo: `extraOnSyx` instead of `extraOnSix`. The whole test suite passed. Vitest executes TypeScript without checking the types, and the tests exercised the behaviour through paths that didn't expose the misspelled property. The typechecker caught it.

So I run three independent gates on every change:

```bash
npm run test:run   # vitest
npm run lint       # oxlint
npm run build      # tsc -b && vite build
```

Passing tests, clean lint and valid types are three different claims. Treating any one of them as "it works" is how generated code ships broken.

## The same loop in production

I use this same method in production projects whose code I can't show: spec first, tests before implementation, generated code treated as untrusted until it passes the gates, human review before merge. The clients and the code are private; the method is not. That's why OddSmith matters to me beyond being a calculator — it's the public, commit-by-commit proof of how I work.

## If you're starting

You don't need my exact setup. You need three things:

- **Constrain the agents.** Roles and permissions, not just prompts. An agent that can't touch the tests can't cheat them.
- **Verify independently.** Tests, types and lint as separate gates. One green checkmark is not evidence.
- **Own the design.** The moment you let the model decide the abstraction, you're maintaining someone else's mental model — and it didn't have one.

The tools will change every six months. The loop stays.

---

[OddSmith repository](https://github.com/luismontoto/OddSmith) · [Development workflow](https://github.com/luismontoto/OddSmith#development-workflow) · [Live application](https://oddsmith-seven.vercel.app/) · [OddSmith devlog series](/blog?tag=oddsmith)

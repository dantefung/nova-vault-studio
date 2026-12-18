---
title: "Testing for coding agents：给 Agent 自检能力才能规模化并行"
author: "Addy Osmani (@addyosmani)"
date: "2026-12-18"
source: "X (Twitter)"
url: "https://x.com/addyosmani/status/2133821323004760171"
tags: ["ai","agent","testing","验证循环","工程实践"]
---

# Testing for coding agents：给 Agent 自检能力才能规模化并行

> **作者**：Addy Osmani (@addyosmani)  
> **原文链接**：https://x.com/addyosmani/status/2133821323004760171  
> **文章链接**：https://x.com/i/article/2133335290442067968  
> **发布日期**：2026-12-18  
> **摘要**：The most effective thing you can do to improve agent performance is to give it a way to check its work.  This lets it self-correct. The more automated validation you can run, the more you can give to

---

The most effective thing you can do to improve agent performance is to give it a way to check its work.  This lets it self-correct. The more automated validation you can run, the more you can give to agents. I'm going to cover how I think different kinds of tests fit in agentic coding.

![image](https://pbs.twimg.com/media/HZy7aCla0AAO6QM.jpg)

Without a validation check, agents will stop when their code appears to be correct. This leaves you finding the bug, describing the bug, and waiting for another attempt. With a validation check, agents can see the check fail and read the error message, allowing them to retry before you ever get involved.

This matters more the more agents you have. You might be able to carefully review one diff at a time, but you certainly can’t do that for ten at once. About 90% of the Claude Code team’s code is written by Claude. Without verification loops you can really only run one or two Claudes at a time, and with them you can run dozens. 


What an agent needs from a check

For the agent to be able to validate, you need to be able to rely on it to run that validation on its own:

• The agent must be able to run the validation in one step (no manual login or starting a service)
• The validation must clearly pass or fail (no need for the agent to interpret the output)
• The validation must include useful information in the failure case (“Expected total $40, got $45” is better than just “Test failed”)
• The validation must be deterministic (the agent shouldn’t be able to get away with flaky tests by just re-running)
• The validation should be fast enough to run many times (a test that takes an hour will just run at the end)

Type checkers, linters, and builds already do all of this, so turn those on first. 

![image](https://pbs.twimg.com/media/HZy9zwwbQAAi6dy.jpg)

They catch a lot of small issues, but can’t say whether the application is correct. That’s the job of tests, and different types of tests will catch different issues.

Unit and integration tests

Unit tests check small pieces of your code – you can test a lot but it doesn’t mean the app works. If the agent is writing both the code and the test, it can easily get both wrong in the same direction.

For example, you might ask an agent to implement a 10% discount for orders over $100. The agent might read that as “$100 or more”, write code to compute total >= 100, and then write a test to confirm that an order of $100 triggers a discount. The test passes, but it only proves that the code behaves the way the agent thought you wanted.

![image](https://pbs.twimg.com/media/HZy8vH0a0AAnAnz.jpg)

Unit tests written by agents can be improved by giving them the inputs and outputs. “A $100 order should cost $100, a $101 order should cost $90.90” is one line and there’s nothing left to guess. Have the agent write the test first and watch it fail. If it’s never failed, you don’t know if the test actually checks anything. For bug fixes, ask for a reproduction test before the fix. That way you know the fix caused the test to pass.

Integration tests

Unit tests are great for fast feedback, but they’re not enough on their own. 

Integration tests check that those pieces work together, like your API and your database. They will find issues that don’t belong to one part or the other, like something renamed in your code but not in your migration, or a date that’s stored in one timezone but read in another, or an API returning null when a consumer expects an empty list.

![image](https://pbs.twimg.com/media/HZy9BKIb0AA1ZEP.jpg)

Wherever possible, use real services in your integration tests. A real Postgres instance in a container will catch invalid queries or missing constraints, for example, whereas using a mocked database won’t. 

Mock out services you can’t control, like a payment provider, but try to use their test mode if available.

End-to-end tests

End-to-end tests go through your app like a user would. If you sell things, one user journey is finding a product, adding it to the cart and paying for it. Your end-to-end test contract with the agent is: don’t change the test, just make this pass.

This is harder for an agent to cheat on because it isn’t part of the implementation. The agent can completely rewrite the cart, switch to a different state library, restructure the API, and still get the same result from the test, which is that a user can buy a product. Because of this, end-to-end tests are a good way to hand off a big change where you agree on what the user should be able to do and leave the implementation to the agent.

![image](https://pbs.twimg.com/media/HZy9PPjaQAAw-21.jpg)

Of course, harder to cheat on doesn’t mean impossible. The agent could always just hardcode the response or special case for the test user. Testing at multiple points can help, such as verifying both that the total is correct on the confirmation page after payment and that the order appears in the order history.

You only know about the journeys you test, though, so start with the ones that matter most. A good way to pick those is to ask what you’d want to be woken up for in the middle of the night. Signing up, logging in, and purchasing are usually on the list, while changing an avatar is usually not. Then add the ways those journeys can go wrong, like a payment failing or an item in the cart running out of stock.

End-to-end tests are slower than unit tests, and a big reason why they’re flaky is lack of investment. Seeded data, reliable selectors, a hermetic environment and running them in parallel all help a lot.

Seeded data means each test starts with a known state. Every test should have its own user and data so there’s no dependency on previous tests. Reliable selectors find the “Add to cart” button by its label like a user would, so a CSS change won’t break your test. A hermetic environment means the test doesn’t depend on anything outside itself, so run the app, the database and any mocks locally. Running in parallel works only if there’s no shared data, so make sure you have data seeding correct first.

Another common cause of flakiness is waiting. Artificially waiting for two seconds is too short for slow machines and wasteful for fast machines. Instead, wait for something like the confirmation message to appear. Flaky tests should be treated as bugs. Teams learn to ignore a flaky test suite, and agents can’t distinguish between flakes and genuine bugs.

Property-based tests

Property-based tests are great as well – rather than writing test cases, write down what should always be true, like the cart total never going below zero, and have fast-check or Hypothesis generate the cases. It’s harder for the agent to write code to fit the inputs because it doesn’t know what they’ll be.

![image](https://pbs.twimg.com/media/HZy9byha4AExteV.jpg)

For the cart, it’ll try an empty cart with a coupon, or a coupon that’s more than the order, without you needing to come up with it. When something fails it shrinks it down to the simplest case, like “no items, 1 cent coupon”, and you can hand that straight to an agent.

Generating properties is the hardest part of property-based testing. You’ll see these patterns a lot:

• Round trips: saving something and loading it will give you back the same thing.
• Boundaries: a total will never be negative, inventory will never be negative.
• Idempotence: doing something twice is the same as doing it once. For example, processing a webhook twice will have the same result as processing it once.
• Consistency: a fast implementation will produce the same result as a slow one that is known to be correct.

It’s rare you can get away with a single property. A cart total that always returns zero will never go below zero either. Pair it with another property, like when no coupon is passed, the total is the sum of the price times the quantity. You can ask an agent to come up with properties. But ultimately it’s up to you to choose the properties that are true for your application. Areas to look for are pricing, permissions, parsing, and dates.

TLA+ specs

TLA+ specs are used to design concurrent, queueing, and distributed protocols. You write down the design, and a model checker goes through the different orders things can happen in and looks for the ones that break it. You can do that before you write any code.

![image](https://pbs.twimg.com/media/HZy9m87bwAAaxG7.jpg)

Imagine a job queue where a worker grabs a job, does it, and marks it as done. When a worker fails, its claim will eventually expire and be picked up by another worker. Seems OK, but what if the first worker just wasn’t finished yet? Then it completes, and the customer is billed twice. This is hard to catch with regular tests because it only happens when things run in a particular order.

A model checker will try every possible order in your model. When it finds a failure, you get a sequence of events that can cause it, and you can then adjust your design. For example, you could give every claim a number, and have the billing step reject old claims. Then you can re-run the checker to see if it’s fixed.

You still have to test the code itself. The checker looks at the design, usually in a simple way, e.g., with three workers and two jobs. It knows nothing about whether your code actually implements the design, but you can translate the same rules to the code as property-based tests or as assertions.

Writing TLA+ is costly and tedious, but agents are good at writing and maintaining formal specs, so it’s much easier to maintain them now. You still have to check the spec says what you meant. Read through the rules closely (they’re usually only a few lines) and ask the agent to explain them in natural language. Then, have it break the design on purpose and make sure the checker complains. If it doesn’t, then you’re checking something different than you think.

This is probably not necessary for most apps. But if you have multiple things touching the same state, and it’s costly to get wrong, like payments, locking, retries, or device sync, it can be worth it.

Building an e2e suite with Claude Code

If you don’t have a comprehensive e2e test suite, you can have Claude Code build one for you. Use this workflow / prompt:

1. Identify the critical user journeys based on the codebase 
2. Help me check the list
3. Set up the test framework (Playwright is a good default choice)
4. Make one of the user journeys pass using seeded data and a one-line command
5. Add the rest of the journeys – write each test one by one and make it pass
6. Make it run on a real browser – make sure it finds things the way a user would, like a button by its label
7. Put the test command in CLAUDE.md – then write a hook that stops the agent from changing tests without asking, and another that makes sure the test command gets run

Checking the list is the most important step, as the rest builds on it. Your code tells you what the app can do but it can’t tell you what the business cares about, so iterate on the list of user journeys and make sure it includes what’s important and excludes what’s not critical. 

Check that the expected behavior for each journey is correct (and not a bug) and fix it if needed.

For the first journey, pick a complex one that uses most of the system, like checkout. That way you can solve logging in, seeding, and third-party services in one go. Make sure you read the test carefully, because this will be the pattern for the rest. If you write a new test that fails, ask Claude if the test or the app is wrong before it changes anything. You’ll probably find actual bugs! Once a test passes, try and break the feature on purpose to ensure the test fails.

CLAUDE.md provides instructions for Claude, but it’s still an instruction and can be skipped. A hook is a script that Claude Code runs automatically. Once you have a test suite, you should turn these on or else the first one will interrupt you on every new test.

There are a few important things to keep in mind with these hooks. The first hook, the one that protects your tests, only applies to editing tools that Claude can use. You can still update a test file using a shell command like sed. To prevent problems, run the test suite as part of your CI workflow, and make sure that pull requests that affect the e2e folder require manual review. The second hook runs your test command every time Claude completes a turn. If the full end-to-end test suite is too slow to run on every interaction, consider running a handful of the most important flows and leave the rest for your CI workflow.

Your test suite decides what you can delegate

Great engineering is writing tests so you can make changes. 

Engineering teams tend to be able to use their intuition to hide the fact that their test suite is weak. Someone on the team might remember that you can’t touch the date handling code without breaking the billing code, or that you have to manually test a specific page before making a release. Agents mostly can’t do that. They have to work from the repository and the prompts they receive. So a rule that only exists in someone’s head is basically non-existent.

Every time you identify something that you would have tested but didn’t, convert it into a test case. You only need to explain this once, and then it becomes a fact that the agent and new team members always know.

When the critical paths are covered with tests you trust, you can give an agent a large change and check the result works. If they aren’t, stick with smaller changes and read the diff – or have the agent write the tests first.

You still have to make some of the calls yourself. A test suite can’t tell you if it’s worth building a feature, if the UI/UX looks right, or if the code will be maintainable in a year. You also need to evaluate the security of your code. The test suite mainly covers the expected user flows.

If you don’t know where to begin, pick a critical user journey that you don’t want to break, and get it passing with a single command. 

The quality of your test suite decides how much you can safely offload to agents, and you can also use them to write the tests you’re missing.

![image](https://pbs.twimg.com/media/HZy29tYbEAA_XfL.png)

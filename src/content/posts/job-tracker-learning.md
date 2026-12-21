---
title: My Job Tracker Has a Learning Tab Now
description: The job tracker now keeps track of what I'm studying, and it can publish a page that shows the work as it happens.
date: 2026-12-21
tags: [Projects, Job tracker, Claude Code]
draft: true
---

Last month I wrote about [building a job tracker](/posts/slopware-job-tracker/) with a crew of AI agents. I figured that would be the end of it. Then I kept opening it every morning, and every morning I thought of one more thing it should do. So it grew.

There are two new things since then. You can rate how an interview went, and there's a whole second tab for what I'm studying.

The study tab went live on a Sunday night, and my study plan kicked off Monday morning. Good timing: day one of studying is also day one of the tool.

## Why it needed one

I'm working toward a Salesforce Platform Administrator certification, then a CompTIA A+ retake and Security+, with a set of small AI agent labs on the side.

You can write "currently studying for" on a resume, and I have. This time I wanted something people could actually look at: what's done, what's next, how the practice tests are going, and how many hours went in. I like the idea of learning out loud. If I say I'm working on something, you can go see it.

## The Learning tab

Everything I'm working toward is a track. Each track gets milestones, which can be steps, courses, labs or exams, and an exam gets a pass mark. Then I log time against it: a study session, a build session, or a practice test with a score.

The practice-test chart is my favorite part. Every score lands on a little trend line next to the exam's pass mark, so I can watch the line climb toward the goal. When it sits comfortably above, I book the exam. That's a lot more satisfying than guessing whether I'm ready.

Up top is the week at a glance: hours so far against a weekly goal, one bar per day, and a streak counter. I'm a sucker for a streak. On the right, what's due next and what I logged recently. Press `t` to flip between applications and learning, and `l` to log time from anywhere.

<figure class="shot">
  <a href="/images/job-tracker-learning/learning-tab.webp"><img src="/images/job-tracker-learning/learning-tab.webp" alt="The Learning tab: this week's study time against a goal, a Salesforce Platform Administrator track with six milestones and a practice-test trend against a 65 percent pass mark, and a rail of upcoming milestones and recent sessions" width="1600" height="1000" loading="lazy" /></a>
  <figcaption>Demo data from a made-up learner. That climb from 61 to 79 percent is the line I'm hoping to see.</figcaption>
</figure>

## The public page

The tab can publish a read-only page, and mine is live at [learn.thezdev.com](https://learn.thezdev.com/). Right now it's a fresh, empty heatmap waiting for its first square. I'm looking forward to filling it in.

This is the one page on the server anyone can open without logging in, so it got the most care. The rule going in: easy to share, and private until I say otherwise.

That works out to three switches. The whole page stays off until I publish it, and until then it's a 404 for everyone. Each track starts hidden until I mark it public. Any single milestone can be hidden on its own. Something shows up only when all three say yes.

Study sessions never show up one at a time. The page adds them up per day, and those daily totals become the heatmap. My session notes stay on the server, so I can be completely honest in them ("sharing rules: still confused, trying again tomorrow") without anyone reading over my shoulder. Hours and practice scores each have their own switch too. Mine are on, because showing the climb is kind of the point.

Since it's public, it's built a little differently from the rest of the app. The server writes it as plain HTML with no JavaScript at all, every value is escaped, and the browser is told not to run anything it didn't expect. It lives on its own hostname that answers four paths and nothing else, so it can't become a side door into the tracker. Tests make sure nothing private ever sneaks onto it.

<figure class="shot">
  <a href="/images/job-tracker-learning/learning-page.webp"><img src="/images/job-tracker-learning/learning-page.webp" alt="A public learning page for a fictional person: a serif headline, totals for hours logged, weeks in a row and milestones done, and a study heatmap from October to December" width="1600" height="1000" loading="lazy" /></a>
  <figcaption>The demo's public page. Made-up person, real layout. Mine will look like this once the squares fill in.</figcaption>
</figure>

## Debriefs

This one came first, and it fixed something that bugged me. After a screen or an interview, the tracker had no way to record that it happened. The application kept its old next step, the date passed, and it turned red as overdue, even when the interview had gone well.

Now there's a debrief on the timeline: which round, a rating from 1 to 5, and a comment. Each number has a definition, so a 4 means the same thing every time. A 5 means it flowed, I was strong, and they showed they want me. A 1 means it didn't land. The scale is the same for every round, and the form reminds you that early screens are easier to rate high. At 3 or lower, the comment box asks what might sink it, which is a good question to answer while the call is still fresh.

Logging one moves the next step to "waiting to hear back," with a follow-up date five business days out, so the application stops nagging and starts waiting. The ratings are stored as numbers, so Claude can pull every debrief into one list. In a few months I'll be able to see whether how I felt after a call matches what happened next. I'm genuinely curious about that one.

## How it got built

Same setup as last time. I decided what it should do and how it should behave, Claude Code did the typing, and I reviewed what came back before it shipped. Most of my calls this round were about privacy: what a stranger should see, what should never leave the server, and what the page should do before I'm ready to share it. Those turned out to be the most interesting problems in the whole update.

<table class="facts">
  <tbody>
    <tr><td>Automated tests</td><td>50 last month, 88 now</td></tr>
    <tr><td>New database tables</td><td>3: tracks, milestones, study sessions</td></tr>
    <tr><td>Paths the public host answers</td><td>4</td></tr>
    <tr><td>JavaScript on the public page</td><td>none</td></tr>
    <tr><td>Session notes on the public page</td><td>none, ever</td></tr>
    <tr><td>Filled-in squares on my heatmap</td><td>0, for now</td></tr>
  </tbody>
</table>

Check back in February. The plan is a certification on that page, with a heatmap full of squares underneath it.

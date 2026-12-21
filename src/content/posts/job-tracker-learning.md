---
title: My Job Tracker Has a Learning Tab Now
description: The job tracker now keeps track of what I'm studying, and it publishes a page that shows the work instead of just claiming it.
date: 2026-12-21
tags: [Projects, Job tracker, Claude Code]
draft: true
---

Last month I wrote about [building a job tracker](/posts/slopware-job-tracker/) with a crew of AI agents, and I said I would not maintain it. I have maintained it. There are two new things since then: a way to rate how an interview went, and a whole second tab for what I'm studying.

The study tab went live on a Sunday night. My study plan starts Monday. Some people sharpen their pencils.

## Why it needed one

I'm working toward a Salesforce Platform Administrator certification, then a CompTIA A+ retake and Security+, with a set of small AI agent labs on the side.

Anyone can put "currently studying for" on a resume. I've done it. It costs nothing to type and it proves nothing to read. I wanted the version you can check: what's done, what's next, how the practice tests are going, and how many hours went in. If I'm going to say I'm learning something, I'd like the receipts to be one click away.

## The Learning tab

Each thing I'm working toward is a track. A track holds milestones, which are steps, courses, labs or exams, and an exam gets a pass mark. Then I log time against it: a study session, a build session, or a practice test with a score.

The scores are the part I care about most. Every practice test lands on a small trend line next to the exam's pass mark, so the question "am I ready to book this?" gets answered by a chart instead of a mood.

Up top, the week: hours so far against a weekly goal, one bar per day, and a streak counter that I expect to resent. On the right, what's due next and what I logged recently. Press `t` to switch between applications and learning, and `l` to log time from anywhere.

<figure class="shot">
  <a href="/images/job-tracker-learning/learning-tab.webp"><img src="/images/job-tracker-learning/learning-tab.webp" alt="The Learning tab: this week's study time against a goal, a Salesforce Platform Administrator track with six milestones and a practice-test trend against a 65 percent pass mark, and a rail of upcoming milestones and recent sessions" width="1600" height="1000" loading="lazy" /></a>
  <figcaption>Demo data. This person is fictional, and so is their 79 percent.</figcaption>
</figure>

## The public page

The tab can publish a read-only page, and mine is live at [learn.thezdev.com](https://learn.thezdev.com/). As of this writing it says zero hours logged, which is accurate. It's day one.

This is the only page on the server that doesn't sit behind a login, so it got more thought than anything else in the update. The rule going in was simple: shareable, and private by default.

In practice that means three switches. The page as a whole is off until I publish it, and until then it's a 404 for everyone. Each track starts hidden until I mark it public. Each milestone can be hidden on its own. Something shows up only when all three say yes.

Study sessions never show up one at a time. The page adds them up per day, and those totals become the heatmap. Session notes stay on the server, so if I write "did not understand sharing rules, cried a little," that's between me and SQLite. Practice scores and hours can each be switched off if a week goes badly. I've left them on, which is either confidence or a lack of foresight.

Because it's public, it's built differently from the rest of the app. The server writes it as plain HTML with no JavaScript at all, every value is escaped, and the browser is told not to run anything it didn't expect. It lives on its own hostname that answers four paths and returns 404 for everything else, so it can't be used as a side door into the tracker. There are tests that check the public view never picks up a private field.

<figure class="shot">
  <a href="/images/job-tracker-learning/learning-page.webp"><img src="/images/job-tracker-learning/learning-page.webp" alt="A public learning page for a fictional person: a serif headline, totals for hours logged, weeks in a row and milestones done, and a study heatmap from October to December" width="1600" height="1000" loading="lazy" /></a>
  <figcaption>The demo's public page. Made-up person, real layout. Mine has a lot more empty squares.</figcaption>
</figure>

## Debriefs

The other new thing is smaller and came first. After a screen or an interview, the tracker had no way to record that it happened. The application kept its old next step, the date passed, and it turned red as overdue, which is not what you want to see the evening after an interview that went fine.

Now there's a debrief on the timeline: which round, a rating from 1 to 5, and a comment. Each number has a definition. A 5 means it flowed, I was strong, and they showed they want me. A 1 means it didn't land, and the definition stops there because nothing else needs saying. The scale is the same for every round, which makes an early screen easier to rate high, and the form tells you that before you pick. At 3 or lower, the comment box asks what might sink it.

Logging one moves the next step to "waiting to hear back," with a follow-up date five business days out. The ratings are stored as numbers, so Claude can pull every debrief into one list. Give it a few months and I'll know whether my 4s mean anything.

## How it got built

Same arrangement as last time. I decided what it should do and how it should behave, Claude Code did the typing, and I reviewed what came back before it shipped. The calls that mattered here were about privacy: what a stranger should be able to see, what should never leave the server, and what the page should do before I'm ready to show it to anyone.

<table class="facts">
  <tbody>
    <tr><td>Automated tests</td><td>50 last month, 88 now</td></tr>
    <tr><td>New database tables</td><td>3: tracks, milestones, study sessions</td></tr>
    <tr><td>Paths the public host answers</td><td>4</td></tr>
    <tr><td>JavaScript on the public page</td><td>none</td></tr>
    <tr><td>Session notes on the public page</td><td>none, ever</td></tr>
    <tr><td>Hours on my public page today</td><td>0</td></tr>
  </tbody>
</table>

Check back in February. Either there's a certification on that page, or there's a very honest heatmap.

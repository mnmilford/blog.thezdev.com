---
title: Three AIs Made My Video Resume
description: I gave Claude, Codex and Gemini the same job, then built a portfolio site around the results. The labs got a film of their own.
date: 2026-12-24
tags: [Projects, Claude Code, Portfolio]
draft: false
---

On Wednesday morning I typed what I called "a bit of a strange request" into Claude Code. I wanted a promotional video for myself, a video resume of sorts, for a portfolio site that didn't exist yet.

Fifteen minutes later I had one. By lunch I had three, from three different AI models, and a site to put them on.

## The first video

I gave Claude very little to go on. It was already working inside my projects, so it went and looked around, then came back with a story. An old VCR blinks 12:00 in the dark until somebody sets the clock. "It started with helping my grandparents." That line is mine. The VCR was Claude's idea.

The video goes on through my years at Zoho and the things I've built since. The job tracker in it is the real one, running on made-up companies. So is the wallpaper, and its music bars are following the video's own soundtrack.

I had three notes:

- **The music** sounded a little too corporate. I asked for a kalimba and a sense of wonder.
- **The colors** should be darker.
- **One caption** joked about a chart nobody asked for. I wanted it to say what the chart does.

The new version was ready 28 minutes after I first asked.

<figure class="shot">
  <video controls playsinline preload="none" width="1920" height="1080" poster="https://thezdev.com/video/claude.jpg" src="https://thezdev.com/video/claude.mp4" aria-label="Video resume made by Claude, 70 seconds"></video>
  <figcaption>Claude's version. 70 seconds, music, no voice. You'll want the sound on for the wallpaper.</figcaption>
</figure>

## Then I asked two more

I use more than one AI model, so I wanted to see what the others would do with the same job. I had Claude write a brief for Codex and Gemini with my facts, my own words, what I'd learned I liked, and one firm rule: don't invent anything. It left out Claude's ideas so the other two would have to come up with their own.

Codex sent a paper airplane over Austin at night. It flies past my grandparents' house, between two skyscrapers labeled Billing and CRM, and through a sky full of lanterns. I love the animation in this one.

<figure class="shot">
  <video controls playsinline preload="none" width="1920" height="1080" poster="https://thezdev.com/video/codex.jpg" src="https://thezdev.com/video/codex.mp4" aria-label="Video resume made by Codex, 72 seconds"></video>
  <figcaption>Codex. The paper airplane is on screen for most of my career.</figcaption>
</figure>

Gemini went for diagrams. Boxes connect to other boxes, and one support team splits into three. It's the closest of the three to a resume, and the easiest to skim.

<figure class="shot">
  <video controls playsinline preload="none" width="1920" height="1080" poster="https://thezdev.com/video/gemini.jpg" src="https://thezdev.com/video/gemini.mp4" aria-label="Video resume made by Gemini, 68 seconds"></video>
  <figcaption>Gemini. Same facts, drawn as a system.</figcaption>
</figure>

## Why Claude's goes first

I put Claude's version first on the site because it shows the real things I built. It could open my projects and film them. Codex and Gemini were working from a written brief, so they drew their own versions.

That makes it an uneven contest, and the site says which model had what. It's also the most useful thing I took from the experiment. All three models can make something good from a page of facts. The one already inside my projects made something only I could use.

## A home for them

[thezdev.com](https://thezdev.com) went up that same morning. It's one page: the videos, where I've worked, what I've built, and links to everything else. I couldn't choose just one video, so there's a switch and you can pick.

<figure class="shot">
  <a href="/images/three-ai-video-resumes/portfolio.webp"><img src="/images/three-ai-video-resumes/portfolio.webp" alt="The top of thezdev.com: Michael Milford's name in white and teal, a switch with Claude, Codex and Gemini, and the Codex video's opening shot of Austin at night" width="1600" height="1000" loading="lazy" /></a>
  <figcaption>The switch, set to Codex.</figcaption>
</figure>

My favorite detail is one you can't see. The work history on the page and the resume you can download are built from the same file, so they always say the same thing. I've spent a lot of my career getting two systems to agree with each other. It was nice to start with one.

## The labs grew too

[The labs](https://labs.thezdev.com) are where I keep things you can click on. Two projects moved in this week.

[SIGNAL//WALL](https://labs.thezdev.com/signal-wall/), my animated wallpaper, now runs right in your browser. You can switch scenes before you decide to install it.

[Delivery Planner](https://labs.thezdev.com/delivery-planner/) is the project planning app I built at BusinessNext. The app belongs to them, so I couldn't just hand out a login. I made a tour instead, with 18 screenshots of the real app running on made-up projects. The hardest part of that app was keeping it in step with Azure DevOps when people change things on both sides, so there's also [a small demo of that idea](https://labs.thezdev.com/delivery-planner/sync-demo/), written from scratch. Go ahead and try to break it.

## The film

A tour with 18 screenshots is a lot to ask of someone who just wants to know what the app does. So on Thursday I asked Claude for one more video, two minutes at most, that tells the story of how the app helps a team plan and track its work.

It came back with a tea company that needs new tills in fourteen shops by January 22. The team makes a plan and agrees on the dates. Then one task takes three extra days, and you watch everything behind it slide.

<figure class="shot">
  <video controls playsinline preload="none" width="1920" height="1080" poster="https://labs.thezdev.com/delivery-planner/video/delivery-planner.jpg" src="https://labs.thezdev.com/delivery-planner/video/delivery-planner.mp4" aria-label="The Delivery Planner film, 98 seconds"></video>
  <figcaption>98 seconds. The tea company is made up. The app is real.</figcaption>
</figure>

When the dates move in the film, that's the app doing its own math. Claude ran a copy of it against a pretend version of Azure DevOps, made the change, and captured the screens before and after.

## How a video gets made this way

There's no video editor and no stock footage in Claude's two videos. Each one is a small program. You give it a moment in time, it draws that moment, and it does that 60 times for every second. The Delivery Planner film is 5,904 drawings in a row.

The music is code too. Every kalimba note is calculated, and the notes land on what's happening on screen. When the late task pushes the rest of the plan back, the tune tumbles down with it.

Here's the part I find funny: Claude can't hear any of it. It can measure the volume and check that nothing distorts, and then it has to ask me whether the song is any good.

<table class="facts">
  <tbody>
    <tr><td>First video requested</td><td>Wednesday, Dec 23, 10:28 AM</td></tr>
    <tr><td>The version I kept</td><td>10:56 AM</td></tr>
    <tr><td>thezdev.com up and running</td><td>11:47 AM</td></tr>
    <tr><td>Videos on the site</td><td>3, plus 1 on the labs</td></tr>
    <tr><td>Drawings in the Delivery Planner film</td><td>5,904</td></tr>
    <tr><td>Video editors opened</td><td>0</td></tr>
    <tr><td>Notes Claude has heard</td><td>0</td></tr>
  </tbody>
</table>

The videos were fast. The parts that took judgment were mine: what's true, what stays private, what the music should feel like, and which one you see first.

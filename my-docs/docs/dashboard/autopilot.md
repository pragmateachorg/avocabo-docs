---
sidebar_position: 8
title: Module autopilot
description: Automatically schedule and activate lessons on selected weekdays
---

# Module autopilot

Module autopilot automatically prepares and schedules one lesson with exercises on each selected weekday within a date range. It saves time when you want a steady, predictable lesson pace.

---

## Exercises in each lesson

Each standard lesson includes **6 exercises**:

- **1 theoretical** — Knowledge tree
- **5 practical**:
  - 2 Multiple choice
  - 1 Fill in the blanks (tap to select words)
  - 1 Reading comprehension
  - 1 Categorization

If the module has no suitable materials, autopilot creates a **review lesson** with the same 5 practical types only (no Knowledge tree).

---

## How lessons are chosen

On each autopilot run day, the system first looks for an **existing inactive lesson** in the module that is not yet scheduled. If found, it adds exercises (if missing) and schedules it.

If none exists, it **creates a new lesson** from course materials. If materials are insufficient, it creates a review lesson summarizing prior module content.

---

## Time to review

When a lesson is prepared and scheduled, course teachers receive an **email and push notification** asking them to review it before activation. You can edit the lesson in the course tree before students see it.

For typical weekday schedules, this gives you until the next activation time (often about a day) to review.

---

## Step 1: Open autopilot settings

1. Open a **course** and go to the **Info** tab (or use the course navigation tree).
2. Find the module you want to automate.
3. Open the module menu and choose **Configure Autopilot**.

In the dialog, click **How it works?** for a summary of exercise mix, lesson reuse, and notifications.

---

## Step 2: Configure the schedule

Set:

- **Start date** — when autopilot begins (max 15 calendar days per module).
- **End date** — when it stops.
- **Weekdays** — which days of the week autopilot runs (e.g. Monday, Wednesday, Friday).
- **Activation time** — when each scheduled lesson becomes available to students (in your local timezone).

Only one module in the same course may have autopilot enabled with overlapping dates.

Click **Save**.

---

## Step 3: Monitor

- Autopilot-scheduled lessons appear on the [Calendar](calendar) as **Lesson scheduled (autopilot)**.
- Check the **Lessons to Activate** widget on Home for upcoming activations.
- Review generated lessons in the course tree and edit them as needed.

---

## Remove autopilot

To stop autopilot for a module, open the autopilot settings and click **Remove autopilot**. Already-created lessons remain; no new ones will be generated.

---

## School-wide autopilot setting

Administrators can enable or disable module autopilot for all teachers from **Settings** → **Module autopilot**. See [School settings](school-settings).

Teachers see a message if the feature is disabled at the school level: *"Only admins can change this setting."*

---

## Tips & tricks

- **Pick realistic weekdays**: Match your actual teaching schedule — if you only teach Tuesdays and Thursdays, set those two days.
- **Review the first autopilot lesson**: After the first run, check the generated lesson and exercises. Adjust your module materials or instructions if the quality needs improvement.
- **Combine with materials**: Upload reference documents to the course before enabling autopilot — the AI uses them when generating each lesson.
- **Use the Calendar**: Filter by course to see all autopilot-scheduled dates at a glance.

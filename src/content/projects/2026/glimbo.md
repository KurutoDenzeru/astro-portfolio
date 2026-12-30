---
title: "Glimbo - Local-First Subscription Tracker"
summary: "📡 Local-first subscription tracker for iOS, Android, and web — brand icons, calendar sync, reminders, and app lock. Built with Expo, Expo UI, and SQLite."
date: "Dec 29, 2026"
draft: true
tags:
- Expo
- React Native
- Typescript
- Android
- iOS
repoUrl: https://github.com/KurutoDenzeru/glimbo
coverAlt: 'Glimbo - Local-First Subscription Tracker'
---

Local-first subscription tracker for iOS, Android, and web. Track renewals, spending, and provider icons with native Expo UI, calendar sync, local reminders, and no account or server.

## ⚡ Getting Started

Clone the repo, install dependencies, and start Expo:

```bash
git clone https://github.com/KurutoDenzeru/glimbo.git
cd glimbo
bun install
bunx expo start
```

Press `i` for iOS, `a` for Android, or `w` for web. You can also run `bun run ios`, `bun run android`, or `bun run web`.

Create a native development build when you need native modules:

```bash
bunx expo run:ios
bunx expo run:android
```

## 📦 Build for Production

Export static web files or build native apps:

```bash
bunx expo export --platform web
bunx expo run:ios --configuration Release
bunx expo run:android --variant release
```

Native builds use Expo prebuild output in `ios/` and `android/`. Both folders are generated and ignored by git. Run `bunx expo prebuild --clean` after changing native config or plugins.

## 🧪 Checks

```bash
bun run typecheck   # tsc --noEmit
bun run test        # Jest unit tests
bun run db:generate # Generate Drizzle migrations after schema changes
```

Before opening a pull request, run `bun run typecheck` and `bun run test`.

## 🗂️ Project Structure

The app is split into platform screens, shared data logic, and testable helpers:

```text
app/
  _layout.tsx                 Migrations, settings, lock gate, Stack, web shell
  (tabs)/_layout.tsx          Native tabs for iOS and Android
  (tabs)/index.tsx            Dashboard
  (tabs)/subscriptions.tsx    Subscription list
  (tabs)/charts.tsx           Category and forecast charts
  settings.tsx                Settings sheet
  subscription/new.tsx        Quick-add bottom sheet
  subscription/[id]/index.tsx Detail
  subscription/[id]/edit.tsx  Full edit form
components/
  screens/                    Shared web screens plus .ios.tsx and .android.tsx native trees
  native/                     Expo UI Host wrappers, palettes, and iOS sheet header
  BrandIcon.tsx               Brand tiles, AI marks, custom images, category icons
  SpendBarChart.tsx           SVG bar chart for Android and web
  WebShell.tsx                Sidebar and dock for web
  WebUI.tsx                   Web cards, buttons, inputs, chips
db/
  schema.ts                   Drizzle schema for subscriptions, price_history, settings
  client.ts                   Opens SQLite and runs migrations
  queries.ts                  Local queries
drizzle/                      Generated migrations and metadata
lib/
  app-context.tsx             Startup, settings, subscription actions, calendar sync
  billing.ts                  Cycles, date math, roll-forward, monthly normalization
  money.ts                    Currency formatting and parsing
  subscriptions.ts            Totals, categories, forecast, price changes
  catalog.ts                  Subscription categories and brand presets
  brand-image.ts              Custom provider image picker and color palette
  onboarding.ts               Onboarding steps
  calendar.ts                 expo-calendar connection and event sync
  calendar-payload.ts         Pure renewal event payload builder
  notifications.ts            Local renewal reminders
  app-lock.ts                 Biometric and passcode gate
  settings.ts                 Settings defaults and parsing
  validation.ts               Zod schemas and option labels
  theme.ts                    Web color tokens and spacing
__tests__/                    Jest tests
```

## 📊 Data Model

Three SQLite tables store everything on device:

- `subscriptions`: `id`, `name`, `amount_cents`, `currency`, `billing_cycle`, `next_renewal_date`, `category`, `plan`, `brand_id`, `brand_image`, `brand_color`, `notes`, `status`, `calendar_event_id`, `reminder_mode`, `created_at`
- `price_history`: `id`, `subscription_id`, `amount_cents`, `effective_date`
- `settings`: `key`, `value`

Money is stored as integer cents. Custom provider images are stored as data URIs in `brand_image`.

## 📅 Calendar Sync

Calendar sync is one-way from the app to the device calendar.

- Connect from Settings. Pick a calendar or let the app create "Glimbo".
- Event title: `[Name] renews: [amount]`.
- Event date: the next renewal date, as an all-day event.
- Alarm: the reminder days chosen in Settings.
- Notes: billing cycle and a `glimbo://subscription/[id]` deep link.
- Missing events are recreated on app open. Revoked permission keeps local data safe.
- Past renewals roll forward to the next cycle on app open.

## 🤝🏻 Contributing

Contributions are welcome, whether you are fixing bugs, improving docs, or adding features.

Read `CONTRIBUTING.md` for the workflow and `CODE_OF_CONDUCT.md` for community expectations. Report security issues through `SECURITY.md`.

## ⚖️ License

This project is released under the Apache License 2.0. See `LICENSE` for the full text.

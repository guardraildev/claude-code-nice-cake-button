# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Static, single-page website for Mom's Bakery. Everything — markup, CSS and JS — lives in `index.html`. There is no build step, package manager, linter or test suite; open `index.html` in a browser to view it. The only external resource is Google Fonts (Fraunces, Nunito).

## Structure of index.html

- **CSS**: colour tokens on `:root` (`--cream`, `--brown`, `--rose`, `--card`, `--line`). Menu and partner cards share the `.item` card style inside a `.menu` auto-fit grid.
- **Sections** (anchored from the header `<nav>`): `#menu` (baked goods + cakes), `#hours`, `#friends` (a friend's candle business), `#order`. Adding a section means adding a nav link too.
- **Order form script** (bottom of the file): on submit it builds a `mailto:orders@example.com` link with the order in the body. Nothing is sent server-side — the customer's email app must send it.

## Order form "nice check"

Requested by the owner. If the order text matches `/cake|drizzle/i`, the "note to Mom" must contain a word from a kind-word regex and none from a rude-word regex, otherwise a message is shown in `#niceMsg` and nothing is sent. It is a client-side keyword match only (trivially bypassed, English-only, false positives/negatives); the real gate is Mom reviewing each emailed order. Keep the cake-detection regex in sync if cakes are added or renamed on the menu.

## Placeholders still to replace before going live

- `orders@example.com` — the real order address.
- `#friends` section — bracketed `[Friend's Name]` / description text awaiting real details.
- Menu items, prices and opening hours (other than the three cakes) were invented as samples.

## Hosting

Not yet deployed anywhere. Moving to automatic order delivery (e.g. FormSubmit/Formspree) was offered but not done.

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three friends (the "Baba Gang") and the people they share the link with. It is an in-joke site, opened on phones and laptops to show off and laugh.

## Product Purpose

A fictional "most wanted" crime-syndicate site about the three members. Success is that friends open it, laugh, and poke around the private HQ.

## Operating Context

- Public front: landing page and the three member files.
- Private HQ behind one hardcoded login (credentials kept in code on purpose, it is a for-fun site): dashboard with current activities, ongoing heists, and where the three members are on a map of Delhi.
- SvelteKit + Tailwind, deployed as a static site.

## Capabilities and Constraints

- Exactly three members: Gang Leader ("BABA"), Right Hand ("BALI"), Gang Hacker ("Silent Killer"). The former fourth member (Drugs Supplier / "Crack Supplier") is removed everywhere.
- Member descriptions are kept word for word; do not rewrite them.
- Signup page and Firebase are removed; one hardcoded login only.
- Dashboard data (activities, heists, locations) is fictional, authored in one editable file.
- The "reward 3 lakh ₹" line and the disclaimer page stay.

## Brand Commitments

- Name: BABAGANG / The Baba Gang.
- User-pinned look: mafia-style, complete revamp; the Delhi map has a cyberpunk-style animation.
- Member photos are the existing ones in `src/lib`, restyled.

## Evidence on Hand

- Photos: `src/lib/gang_leader_2.jpeg`, `src/lib/bali_2.jpeg`, `src/lib/silent_killer_2.jpeg`.
- Copy: member bios in `src/stores/gang.js`, disclaimer in `src/routes/disclaimer/+page.svelte`.
- Everything in the HQ is fiction and must read as a joke, never as real crime data.

## Product Principles

1. It's a joke played completely straight: commit to the bit.
2. The three members are the content; everything frames them.
3. Edit-in-one-place data, so the gang can update heists themselves.

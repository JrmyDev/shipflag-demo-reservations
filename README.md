# Reservations Atelier (ShipFlag sample project)

A small booking app for a workshop, in the style of an app generated with an AI coding tool
(React, Vite, Supabase). **It is a demonstration project and is not meant to be deployed.**

This repository is the sample project of the ShipFlag demo workspace. It contains intentional
defects, so that a ShipFlag audit has something to find: tables without row-level security, an
unprotected admin page, an API key written in the browser code, outdated dependencies, and a few
others.

- The API key in `src/lib/ai.ts` is a made-up placeholder. It has never been valid.
- There is no real customer data anywhere in this repository.

ShipFlag reviews the code of AI-built web apps before launch: https://shipflag.app

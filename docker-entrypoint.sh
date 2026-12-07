#!/bin/sh
set -eu
npx prisma db push --skip-generate
npx tsx prisma/seed.ts
exec npx next start -H 0.0.0.0 -p 3000

PesaPlan Rebuild — full project scaffold with Learning Hub and tools.
Quick start:
1. npm i
2. cp .env.example .env.local and fill keys
3. npx prisma generate
4. npx prisma migrate dev --name init
5. npm run seed
6. npm run dev

Vercel deployment:
1. Add `DATABASE_URL` in the Vercel project settings for the Production, Preview, and Development environments.
2. Use the PostgreSQL connection string for the deployed database. Do not commit `.env.local` or database credentials.
3. Deploy with the existing build command, `prisma generate && next build`.
4. Run `npx prisma migrate deploy` against the configured database before using database-backed routes.

If PowerShell blocks `npm`, use `npm.cmd run dev` or adjust the local PowerShell execution policy. If a previous Next.js build is stale, remove `.next` and run `npm.cmd run build` again.


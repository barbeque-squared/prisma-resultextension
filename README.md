# prisma-resultextension

Proof of concept that using resultextensions causes a significant slowdown.
With 6 generated fields on 30 database fields, it's usually at least 50% slower than just the 30 database fields.

How to use:
* Put a valid connection string in `prisma.config.ts`
* `npx prisma generate`
* `npx prisma db push`
* `npm run start`

The first time it will be a bit slow because seeding is done in a very inefficient way.

Also try commenting out half of the `generatedX: true` selects and notice how it is pretty much linear between the time without any of the `generatedX` fields, and the time with all of them.

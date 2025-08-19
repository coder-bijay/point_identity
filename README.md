# PointIDentity

### Command to run before deployment

Mandatory steps:: **pnpm i**

1. Init the database run
   `pnpx prisma migrate deploy`

2. Run database seed offer datas
   `pnpx prisma db seed`

3. To Start the application
   `pnpm run`

4. Update email address to "order.email" in contact.service.ts file and payment-confirm > wire-transfer > page.tsx

# 16 Raj BN NCC — Zero-Cost Deployment Guide

## 1. Target Infrastructure (₹0/month)
- **Netlify**: Web App hosting & PWA CDN distribution
- **Neon PostgreSQL**: Database hosting
- **Cloudinary**: Media delivery

## 2. Step-by-Step Netlify Deployment
1. Connect GitHub repository to Netlify using account `gecbarmer.ncc@gmail.com`.
2. Set Build Command: `npm run build`
3. Set Publish Directory: `dist`
4. Environment Variables to add in Netlify Site Configuration:
   - `NEON_DATABASE_URL`: Connection string from Neon.tech
   - `CLOUDINARY_CLOUD_NAME`: Cloudinary Cloud Name
   - `CLOUDINARY_API_KEY`: Cloudinary API Key
   - `CLOUDINARY_API_SECRET`: Cloudinary API Secret
   - `AUTH_SECRET`: Random 32+ character string for JWT signing

## 3. Database Provisioning on Neon
1. Log into Neon.tech with `gecbarmer.ncc@gmail.com`.
2. Create a new PostgreSQL project named `16raj-bn-ncc`.
3. Execute the SQL statements from [`db/schema.sql`](file:///c:/Users/UMESH/Desktop/NCC/db/schema.sql) in Neon SQL Editor.
4. Copy connection URI into Netlify environment settings.

## 4. Cloudinary Provisioning
1. Log into Cloudinary with `gecbarmer.ncc@gmail.com`.
2. Create an unsigned upload preset `ncc_public_uploads`.
3. Configure allowed image formats (`jpg`, `png`, `webp`, `mp4`).

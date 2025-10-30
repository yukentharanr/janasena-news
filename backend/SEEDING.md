# Database Seeding Guide

This guide explains how to populate your database with sample data for the JanaSena News App.

## Prerequisites

1. Make sure MongoDB is running (local or Atlas)
2. Ensure your `.env` file has the correct `MONGODB_URI`
3. Navigate to the backend directory: `cd backend`

## Seeding Commands

### Seed Admin User Only
```bash
npm run seed:admin
```
This creates a default admin user with credentials:
- **Email**: admin@janasena.com (or from `ADMIN_EMAIL` env variable)
- **Password**: Admin@123 (or from `ADMIN_PASSWORD` env variable)

### Seed Sample News Posts Only
```bash
npm run seed:posts
```
This adds 10 sample news posts to the database. **Note**: Admin user must exist first.

### Seed Everything (Admin + Posts)
```bash
npm run seed:all
```
This runs both seeders in sequence - first creates admin, then adds sample posts.

## Sample Data Included

The seed script adds 10 diverse news posts covering:
- Youth empowerment programs
- Farmers rallies and agricultural issues
- Healthcare initiatives
- Social service activities
- Education infrastructure
- Environmental protection
- Artisan support programs
- Women empowerment
- Digital literacy for seniors
- Public protests and issues

Each post includes:
- Title and detailed content
- High-quality images from Unsplash
- Thumbnail URLs
- Relevant tags
- Published status

## Important Notes

⚠️ **Warning**: Running `seed:posts` will **delete all existing posts** and replace them with sample data. Comment out the deletion code in `seedPosts.js` if you want to keep existing posts.

🔄 **Re-seeding**: You can run the seed commands multiple times. The admin seeder checks for existing admin and won't create duplicates.

## Troubleshooting

### "No admin found" error
Run `npm run seed:admin` first to create an admin user.

### Connection errors
Check your `MONGODB_URI` in the `.env` file and ensure MongoDB is accessible.

### Permission errors
Ensure your MongoDB user has write permissions to the database.

## Customizing Sample Data

To add your own sample data:
1. Edit `backend/utils/seedPosts.js`
2. Modify the `samplePosts` array
3. Add/remove posts as needed
4. Update media URLs to your own images
5. Run `npm run seed:posts` again

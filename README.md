# Preview

<img width="270" height="129" alt="image" src="https://github.com/user-attachments/assets/bc2aa4b6-37a0-4cb4-b55f-f83ce35eb9c5" />

## Use it

Add this to your profile README, with the domain of the deployed service:

```md
![Profile Views](https://your-domain/api/your-github-username)
```

## Running the service

# Database Setup Guide

This project now uses **Upstash Redis** as a free database for storing GitHub profile view counts.

## Setup Steps

### 1. Create Upstash Account

- Go to [https://console.upstash.com/](https://console.upstash.com/)
- Sign up for a free account
- Create a new Redis database

### 2. Get Database Credentials

- In your Upstash console, find your Redis database
- Copy the `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`
- These are your database connection credentials

### 3. Configure Environment Variables

Create a `.env.local` file in your project root:

```bash
UPSTASH_REDIS_REST_URL=your_redis_rest_url_here
UPSTASH_REDIS_REST_TOKEN=your_redis_rest_token_here
GITHUB_TOKEN=optional_github_token
```

### 4. Free Tier Limits

- **10,000 requests per day** (perfect for personal projects)
- **256 MB storage** (more than enough for view counts)
- **Global edge locations** for fast response times

## How It Works

- **GET `/api/[username]`**: Returns the SVG badge; the count only increases for requests from GitHub's image proxy (`github-camo` User-Agent)
- **Redis Key Format**: `profile_views:{username}`
- **Username Check**: New names are verified with the GitHub API and cached. Set `GITHUB_TOKEN` to raise the lookup limit from 60 to 5,000 per hour
- **Error Handling**: Errors are logged and never reset a count

## Benefits Over File System

✅ **Scalable**: Handles multiple concurrent requests  
✅ **Reliable**: No file corruption or I/O issues  
✅ **Fast**: Redis is extremely fast for simple key-value operations  
✅ **Free**: Generous free tier for personal projects  
✅ **Global**: Works from any deployment location

## Testing

After setup, test your API:

```bash
curl -A "github-camo" "http://localhost:3000/api/yourusername"
```

This should return an SVG badge with incremented view count.

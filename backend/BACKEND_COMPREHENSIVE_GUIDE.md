# 🎓 Complete Backend Project Guide - YouTube Clone API

> **A Comprehensive Guide for Beginners** - Understanding Every Component, Flow & Functionality

---

## 📚 Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Architecture](#project-architecture)
4. [Database Design & Models](#database-design--models)
5. [API Endpoints Guide](#api-endpoints-guide)
6. [Request/Response Flow](#requestresponse-flow)
7. [Authentication System](#authentication-system)
8. [File Upload System](#file-upload-system)
9. [Error Handling](#error-handling)
10. [Code Structure & Organization](#code-structure--organization)
11. [Postman Testing Guide - Industry Standard](#postman-testing-guide---industry-standard)
12. [Complete Beginner's Guide - Building Backend Systems](#complete-beginners-guide---building-backend-systems)

---

## 1. Project Overview

### What is This Project?

This is a **YouTube Clone Backend API** - a complete video-sharing and social platform built with Node.js. It's a production-ready application that mimics YouTube's core features.

### Key Features

✅ **User Management**: Registration, login, profile management
✅ **Video Upload & Sharing**: Upload, publish, manage videos
✅ **Social Features**: Follow users (subscriptions), like content, comment
✅ **Playlists**: Create and manage video collections
✅ **Tweets**: Short text posts for users
✅ **Watch History**: Track videos users have watched
✅ **Dashboard**: Analytics for channel owners
✅ **Authentication**: Secure JWT-based token system

### Why Build This?

Learning this project teaches you:

- Real-world backend development patterns
- Database relationships & design
- REST API creation
- Authentication & authorization
- File upload handling
- Error handling best practices
- Clean code architecture

---

## 2. Technology Stack

### Backend Frameworks & Libraries

| Component            | Technology       | Why?                                     |
| -------------------- | ---------------- | ---------------------------------------- |
| **Runtime**          | Node.js          | JavaScript runtime for backend           |
| **Web Framework**    | Express.js 5.1.0 | Fast, minimal HTTP framework             |
| **Database**         | MongoDB          | NoSQL database - flexible schema         |
| **ODM**              | Mongoose 8.19.4  | Bridges Node.js and MongoDB with schemas |
| **Authentication**   | JWT              | Secure token-based auth                  |
| **Password Hashing** | bcrypt           | Secure password encryption               |
| **File Upload**      | Multer           | Handles file uploads from forms          |
| **Cloud Storage**    | Cloudinary       | Cloud storage for images/videos          |
| **HTTP Cookies**     | cookie-parser    | Parse and handle cookies                 |
| **CORS**             | cors             | Allow cross-origin requests              |

### Environment & Configuration

- **ES6 Modules**: Modern JavaScript syntax
- **Environment Variables**: `.env` file for config
- **Nodemon**: Auto-restart during development
- **Dotenv**: Load `.env` variables

---

## 3. Project Architecture

### Folder Structure Explained

```
src/
├── index.js              👈 SERVER ENTRY POINT - starts the app
├── app.js               👈 EXPRESS APP SETUP - middleware & routes
├── constants.js         👈 GLOBAL CONSTANTS
├── db/
│   └── db.js           👈 DATABASE CONNECTION SETUP
├── models/             👈 DATABASE SCHEMAS (how data is structured)
│   ├── user.model.js
│   ├── video.model.js
│   ├── comment.model.js
│   ├── tweet.model.js
│   ├── like.model.js
│   ├── playlist.model.js
│   └── subscription.model.js
├── controllers/         👈 BUSINESS LOGIC (what happens when API is called)
│   ├── user.controller.js
│   ├── video.controller.js
│   ├── comment.controller.js
│   └── ... (other controllers)
├── routes/             👈 API ENDPOINTS (URL paths)
│   ├── user.routes.js
│   ├── video.routes.js
│   ├── comment.routes.js
│   └── ... (other routes)
├── middlewares/        👈 INTERCEPT REQUESTS (authentication, logging, etc.)
│   ├── auth.middleware.js      - JWT verification
│   └── multer.middleware.js    - File upload handling
├── utils/              👈 HELPER FUNCTIONS & CLASSES
│   ├── ApiResponse.js          - Format success responses
│   ├── ApiError.js             - Format error responses
│   ├── asyncHandler.js         - Catch errors automatically
│   └── cloudinary.js           - Upload files to cloud
└── public/
    └── temp/           👈 TEMPORARY STORAGE (files before cloud upload)
```

### Architectural Pattern: MVC (Model-View-Controller)

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT (Mobile/Web)                  │
└────────────────────────────┬────────────────────────────────┘
                             │ HTTP Request
                             ▼
┌─────────────────────────────────────────────────────────────┐
│         ROUTES (src/routes/*.routes.js)                     │
│    Defines URLs: /api/v1/users, /api/v1/videos, etc.       │
└────────────────────────────┬────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│      MIDDLEWARE (Authentication & File Upload)              │
│    - verifyJWT: Check if user is logged in                 │
│    - multer: Handle file uploads                           │
└────────────────────────────┬────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│    CONTROLLERS (src/controllers/*.controller.js)            │
│    Business Logic: What to do with the request             │
│    - Get user from database                                │
│    - Update video details                                  │
│    - Create comment, etc.                                  │
└────────────────────────────┬────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│         MODELS (src/models/*.model.js)                      │
│    Database schemas: How data is structured                │
│    - User has username, email, password, etc.              │
│    - Video has title, description, owner, etc.             │
└────────────────────────────┬────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│              MONGODB DATABASE                              │
│         (Actual data storage in cloud)                      │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. Database Design & Models

### What is a Database Model?

A **Model** is like a template or blueprint that defines:

- What fields an entity has
- What type of data each field stores
- Rules/validation for that field
- How entities relate to each other

Think of it like a form template - the User model is like a "User Registration Form" that defines all fields required for a user.

### 4.1 USER Model 👤

**Location**: `src/models/user.model.js`

```javascript
{
  username: String,           // Unique identifier (lowercase)
  email: String,             // Unique email
  fullName: String,          // Display name
  avatar: String,            // URL to profile picture (Cloudinary)
  coverImage: String,        // URL to background image (optional)
  password: String,          // Hashed password (never shown)
  refreshToken: String,      // For session management
  watchHistory: [VideoId],   // Array of watched video IDs
  createdAt: Date,           // When account was created
  updatedAt: Date            // Last update timestamp
}
```

**Special Features**:

- **Pre-save Hook**: Before saving, automatically hash the password using bcrypt
- **Methods**:
  - `isPasswordCorrect(password)` → compares entered password with hashed password
  - `generateAccessToken()` → creates JWT token valid for 15 minutes
  - `generateRefreshToken()` → creates JWT token valid for 7 days

**Why watchHistory?**: YouTube remembers videos you've watched. This array stores video IDs.

---

### 4.2 VIDEO Model 🎬

**Location**: `src/models/video.model.js`

```javascript
{
  videoFile: String,        // URL to actual video (Cloudinary)
  thumbnail: String,        // URL to thumbnail image (Cloudinary)
  title: String,            // Video title
  description: String,      // What video is about
  duration: Number,         // Video length in seconds
  views: Number,            // How many times watched
  isPublished: Boolean,      // Is video visible to public?
  owner: UserId,            // Who uploaded this video
  createdAt: Date,          // When uploaded
  updatedAt: Date           // When last edited
}
```

**Key Concept**:

- Each video `owner` field points to a User (relationship)
- One user can have many videos
- But each video belongs to exactly one user

---

### 4.3 COMMENT Model 💬

**Location**: `src/models/comment.model.js`

```javascript
{
  content: String,          // The comment text
  video: VideoId,           // Which video this comment is on
  owner: UserId,            // Who wrote this comment
  createdAt: Date,          // When posted
  updatedAt: Date           // When edited
}
```

**Key Concept**:

- Many comments can be on one video
- Each comment belongs to one video and one user

---

### 4.4 TWEET Model 🐦

**Location**: `src/models/tweet.model.js`

```javascript
{
  content: String,          // Tweet text
  owner: UserId,            // Who wrote the tweet
  createdAt: Date,          // When posted
  updatedAt: Date           // When edited
}
```

**Key Concept**: Mini-posts from users (like Twitter)

---

### 4.5 LIKE Model ❤️

**Location**: `src/models/like.model.js`

```javascript
{
  video: VideoId,           // Liked video (optional)
  comment: CommentId,       // Liked comment (optional)
  tweet: TweetId,           // Liked tweet (optional)
  likedBy: UserId,          // Who liked it
  createdAt: Date,
  updatedAt: Date
}
```

**🔑 KEY CONCEPT - POLYMORPHIC LIKES**:

This is a clever design pattern! Instead of 3 separate tables:

- `VideoLikes` with video_id and user_id
- `CommentLikes` with comment_id and user_id
- `TweetLikes` with tweet_id and user_id

We have ONE `Like` table where:

- **Only ONE** of `video`, `comment`, or `tweet` is filled
- The other two are `null`

**Why?** Less code, cleaner design, easier to maintain.

**Example**:

```javascript
// Like on video
{ video: VideoId123, comment: null, tweet: null, likedBy: UserId456 }

// Like on comment
{ video: null, comment: CommentId789, tweet: null, likedBy: UserId456 }

// Like on tweet
{ video: null, comment: null, tweet: TweetId234, likedBy: UserId456 }
```

---

### 4.6 PLAYLIST Model 📋

**Location**: `src/models/playlist.model.js`

```javascript
{
  name: String,             // Playlist name (e.g., "My Favorites")
  description: String,      // What this playlist is about
  videos: [VideoId],        // Array of video IDs in playlist
  owner: UserId,            // Who created this playlist
  createdAt: Date,
  updatedAt: Date
}
```

**Key Concept**: Collections of videos grouped together

---

### 4.7 SUBSCRIPTION Model 🔔

**Location**: `src/models/subscription.model.js`

```javascript
{
  subscriber: UserId,       // Person who is following
  channel: UserId,          // Person being followed
  createdAt: Date,
  updatedAt: Date
}
```

**🔑 KEY CONCEPT - SELF-REFERENTIAL RELATIONSHIP**:

Both fields point to User! This means:

- User A can `subscriber` for User B's channel
- User B can have User A as `subscriber`

**Example**:

```javascript
// John subscribes to Sarah's channel
{ subscriber: JohnId, channel: SarahId }

// Sarah subscribes to Mike's channel
{ subscriber: SarahId, channel: MikeId }
```

---

### Database Relationships Visual Map

```
                         ┌─────────────┐
                         │    USER     │
                         └─────────────┘
                         /    |    \    \
                        /     |     \    \
                       /      |      \    ▼
                      /       |       ▼  (channel)
                     /        |    SUBSCRIPTION
                    ▼         |     /  (subscriber)
                 TWEET        |    /
                    |         |   /
                    |         | TWEET
                    |    ┌────┴────┐
                    |    ▼         ▼
                  LIKE  VIDEO   PLAYLIST
                   /|    /|\
                  / |   / | \
                 /  |  /  |  ▼
                ▼   ▼ ▼   |  COMMENT
            TWEET VIDEO COMMENT
```

---

## 5. API Endpoints Guide

### What is an API Endpoint?

An **endpoint** is a URL where you can make a request to get/send/update/delete data.

**Format**: `METHOD /path`

- **METHOD**: GET (read), POST (create), PATCH (update), DELETE (remove)
- **PATH**: URL like `/api/v1/users/login`

### 5.1 Authentication Endpoints 🔐

**Base URL**: `/api/v1/users`

#### Register a New User

```
POST /api/v1/users/register

BODY (form-data):
{
  username: "john_doe"           (required, unique, lowercase)
  email: "john@example.com"      (required, unique, lowercase)
  fullName: "John Doe"           (required)
  password: "securePass123"      (required, min 8 chars)
  confirmPassword: "securePass123" (required, must match password)
  avatar: <FILE>                 (required, image file)
  coverImage: <FILE>             (optional, image file)
}

RESPONSE (Success - 201):
{
  statusCode: 201,
  data: {
    _id: "user_id_123",
    username: "john_doe",
    email: "john@example.com",
    fullName: "John Doe",
    avatar: "https://cloudinary.com/image.jpg",
    coverImage: "https://cloudinary.com/cover.jpg"
  },
  message: "User registered successfully"
}

What happens?
1. Check if user already exists
2. Create temporary files for avatar & coverImage
3. Upload files to Cloudinary
4. Hash password with bcrypt
5. Save user to database
6. Delete temp files
7. Return user (no password!)
```

#### Login User

```
POST /api/v1/users/login

BODY (JSON):
{
  username OR email: "john_doe" or "john@example.com"  (required)
  password: "securePass123"      (required)
}

RESPONSE (Success - 200):
{
  statusCode: 200,
  data: {
    user: {
      _id: "user_id_123",
      username: "john_doe",
      email: "john@example.com",
      avatar: "https://cloudinary.com/image.jpg"
    },
    accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    refreshToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  message: "User logged in successfully"
}

What happens?
1. Find user by username or email
2. Compare entered password with stored hashed password
3. If match:
   - Generate access token (15 min expiry)
   - Generate refresh token (7 day expiry)
   - Save refresh token to database
   - Send tokens as HTTP-only cookies
   - Return user & tokens
4. If no match:
   - Return 401 Unauthorized error
```

#### Logout User

```
POST /api/v1/users/logout

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

RESPONSE (Success - 200):
{
  statusCode: 200,
  data: {},
  message: "User logged out successfully"
}

What happens?
1. Verify access token is valid
2. Delete refresh token from database
3. Clear cookies
4. Return success message
```

#### Refresh Access Token

```
POST /api/v1/users/refresh-token

BODY (JSON):
{
  refreshToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

RESPONSE (Success - 200):
{
  statusCode: 200,
  data: {
    accessToken: "new_access_token_jwt",
    refreshToken: "new_refresh_token_jwt"
  },
  message: "Access token refreshed"
}

What happens?
1. Verify refresh token is valid
2. Check it matches the one stored in database
3. Generate new access token (15 min)
4. Generate new refresh token (7 days)
5. Return new tokens
```

#### Change Password

```
PATCH /api/v1/users/change-password

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

BODY (JSON):
{
  oldPassword: "currentPassword123"
  newPassword: "newPassword456"
  newPasswordConfirm: "newPassword456"
}

What happens?
1. Verify old password matches
2. Check new passwords match each other
3. Hash new password
4. Save to database
5. User must login again with new password
```

### 5.2 User Profile Endpoints 👤

#### Get Current User

```
GET /api/v1/users/current-user

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

RESPONSE (Success - 200):
{
  statusCode: 200,
  data: {
    _id: "user_id_123",
    username: "john_doe",
    email: "john@example.com",
    fullName: "John Doe",
    avatar: "https://cloudinary.com/image.jpg",
    coverImage: "https://cloudinary.com/cover.jpg"
  },
  message: "Current user fetched successfully"
}

What happens?
1. Verify JWT token
2. Get user ID from token
3. Fetch user from database
4. Return user info (no password/token)
```

#### Update Account Details

```
PATCH /api/v1/users/update-account

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

BODY (JSON):
{
  fullName: "John Updated Doe"
  email: "newemail@example.com"
}

RESPONSE (Success - 200):
{
  statusCode: 200,
  data: {
    _id: "user_id_123",
    fullName: "John Updated Doe",
    email: "newemail@example.com"
  },
  message: "Account details updated successfully"
}

What happens?
1. Verify JWT token
2. Update fullName and/or email
3. Save to database
4. Return updated user
```

#### Update Avatar

```
PATCH /api/v1/users/avatar

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

BODY (form-data):
{
  avatar: <NEW_IMAGE_FILE>
}

What happens?
1. Verify JWT token
2. Get old avatar URL from database
3. Delete old image from Cloudinary
4. Upload new image to Cloudinary
5. Save new URL to database
6. Delete temp file
7. Return updated user
```

#### Get User Channel Profile

```
GET /api/v1/users/channel/john_doe

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

RESPONSE (Success - 200):
{
  statusCode: 200,
  data: {
    _id: "user_id_123",
    username: "john_doe",
    fullName: "John Doe",
    avatar: "https://cloudinary.com/image.jpg",
    coverImage: "https://cloudinary.com/cover.jpg",
    subscribersCount: 1500,
    channelsSubscribedToCount: 25,
    isSubscribed: true
  },
  message: "User channel fetched successfully"
}

What happens?
1. Find user by username
2. Count total subscribers
3. Count how many users this person subscribes to
4. Check if current user is subscribed to this channel
5. Return channel info with stats
```

#### Get Watch History

```
GET /api/v1/users/watchHistory

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

RESPONSE (Success - 200):
{
  statusCode: 200,
  data: [
    {
      _id: "video_id_1",
      title: "JavaScript Basics",
      thumbnail: "https://...",
      owner: { username: "john_doe", ... }
    },
    {
      _id: "video_id_2",
      title: "React Tutorial",
      thumbnail: "https://...",
      owner: { username: "jane_doe", ... }
    }
  ],
  message: "Watch history fetched successfully"
}

What happens?
1. Verify JWT token
2. Get user's watchHistory array (video IDs)
3. Populate full video details for each ID
4. Include video owner information
5. Return list of watched videos
```

### 5.3 Video Endpoints 🎬

#### Publish a Video

```
POST /api/v1/videos

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

BODY (form-data):
{
  title: "My First Video"
  description: "This is my first video tutorial"
  videoFile: <ACTUAL_VIDEO_FILE>
  thumbnail: <IMAGE_FILE>
}

What happens?
1. Verify JWT token
2. Validate title & description
3. Upload videoFile to Cloudinary (returns URL)
4. Upload thumbnail to Cloudinary (returns URL)
5. Create video document in database with owner = current user
6. Delete temp files
7. Return created video
```

#### Get All Videos

```
GET /api/v1/videos?page=1&limit=10&query=javascript&sortBy=createdAt&sortType=desc

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

Query Parameters:
- page: Which page (for pagination)
- limit: How many videos per page
- query: Search term (filters title & description)
- sortBy: Field to sort by (createdAt, views, duration)
- sortType: 'asc' or 'desc'

RESPONSE (Success - 200):
{
  statusCode: 200,
  data: {
    docs: [                          // Array of videos
      {
        _id: "video_id_1",
        title: "JavaScript Basics",
        description: "Learn JS",
        thumbnail: "https://...",
        duration: 600,
        views: 1500,
        owner: { username: "john_doe", ... }
      },
      ...
    ],
    totalDocs: 150,                  // Total videos matching query
    limit: 10,                       // Per page
    page: 1,                         // Current page
    totalPages: 15,                  // Total pages
    hasNextPage: true,
    hasPrevPage: false
  },
  message: "Videos fetched successfully"
}

What happens?
1. Parse query parameters
2. Search videos by title/description if query provided
3. Count total matching videos
4. Fetch videos for current page
5. Sort by specified field
6. Populate owner details
7. Return paginated results
```

#### Get Video by ID

```
GET /api/v1/videos/video_id_123

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

RESPONSE (Success - 200):
{
  statusCode: 200,
  data: {
    _id: "video_id_123",
    title: "JavaScript Basics",
    description: "Learn JavaScript",
    videoFile: "https://...",
    thumbnail: "https://...",
    duration: 600,
    views: 1500,
    isPublished: true,
    owner: {
      _id: "user_id_1",
      username: "john_doe",
      avatar: "https://..."
    }
  },
  message: "Video fetched successfully"
}

What happens?
1. Find video by ID
2. Increment views counter by 1
3. Add this video to current user's watchHistory
4. Populate owner details
5. Return video
```

#### Update Video

```
PATCH /api/v1/videos/video_id_123

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

BODY (form-data):
{
  title: "Updated Title"
  description: "Updated description"
  thumbnail: <NEW_IMAGE_FILE> (optional)
}

What happens?
1. Verify JWT token
2. Check user is video owner
3. Update title & description
4. If thumbnail provided:
   - Delete old thumbnail from Cloudinary
   - Upload new thumbnail
   - Save new URL
5. Save changes to database
6. Return updated video
```

#### Delete Video

```
DELETE /api/v1/videos/video_id_123

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

What happens?
1. Verify JWT token
2. Check user is video owner
3. Delete videoFile from Cloudinary
4. Delete thumbnail from Cloudinary
5. Delete video document from database
6. Delete all comments on this video
7. Delete all likes on this video
8. Return success
```

### 5.4 Comment Endpoints 💬

#### Add Comment to Video

```
POST /api/v1/comments/video_id_123

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

BODY (JSON):
{
  content: "Great video! Very helpful."
}

What happens?
1. Verify JWT token
2. Validate comment content
3. Create comment document
4. Link to video and current user
5. Return created comment
```

#### Get Video Comments

```
GET /api/v1/comments/video_id_123?page=1&limit=20

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

What happens?
1. Find all comments for this video
2. Paginate results
3. Populate owner (commenter) details
4. Count likes on each comment
5. Return paginated comments
```

#### Update Comment

```
PATCH /api/v1/comments/c/comment_id_456

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

BODY (JSON):
{
  content: "Updated comment text"
}

What happens?
1. Verify JWT token
2. Check user is comment owner
3. Update content
4. Save to database
5. Return updated comment
```

#### Delete Comment

```
DELETE /api/v1/comments/c/comment_id_456

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

What happens?
1. Verify JWT token
2. Check user is comment owner
3. Delete comment from database
4. Delete all likes on this comment
5. Return success
```

### 5.5 Like Endpoints ❤️

#### Toggle Like on Video

```
POST /api/v1/likes/toggle/v/video_id_123

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

What happens?
1. Verify JWT token
2. Check if like already exists:
   - IF YES: Delete the like (unlike)
   - IF NO: Create new like document
3. Return updated like status
```

#### Get Liked Videos

```
GET /api/v1/likes/videos

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

RESPONSE (Success - 200):
{
  statusCode: 200,
  data: [
    {
      _id: "like_id_1",
      video: {
        _id: "video_id_1",
        title: "JavaScript Basics",
        thumbnail: "https://...",
        views: 1500
      },
      likedBy: "current_user_id"
    },
    ...
  ],
  message: "Liked videos fetched successfully"
}

What happens?
1. Find all likes by current user where video field is populated
2. Populate full video details
3. Return array of liked videos
```

### 5.6 Playlist Endpoints 📋

#### Create Playlist

```
POST /api/v1/playlist

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

BODY (JSON):
{
  name: "My Favorites"
  description: "My favorite videos for later"
}

What happens?
1. Create playlist document
2. Set owner to current user
3. Initialize empty videos array
4. Save to database
5. Return created playlist
```

#### Add Video to Playlist

```
PATCH /api/v1/playlist/add/video_id_123/playlist_id_456

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

What happens?
1. Verify JWT token
2. Check user owns this playlist
3. Check video exists
4. Add video ID to playlist's videos array
5. Save playlist
6. Return updated playlist
```

#### Remove Video from Playlist

```
PATCH /api/v1/playlist/remove/video_id_123/playlist_id_456

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

What happens?
1. Verify JWT token
2. Check user owns this playlist
3. Remove video ID from videos array
4. Save playlist
5. Return updated playlist
```

#### Get User's Playlists

```
GET /api/v1/playlist/user/user_id_123

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

What happens?
1. Find all playlists where owner = specified user_id
2. For each playlist, populate video details
3. Count videos in each playlist
4. Return array of playlists
```

### 5.7 Subscription Endpoints 🔔

#### Subscribe/Unsubscribe to Channel

```
POST /api/v1/subscriptions/c/channel_user_id_789

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

What happens?
1. Verify JWT token
2. Check if subscription already exists:
   - IF YES: Delete subscription (unsubscribe)
   - IF NO: Create new subscription
3. Return subscription status
```

#### Get Subscribers of Channel

```
GET /api/v1/subscriptions/u/channel_user_id_789

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

RESPONSE (Success - 200):
{
  statusCode: 200,
  data: [
    {
      _id: "subscription_id_1",
      subscriber: { username: "user1", avatar: "https://..." },
      channel: "channel_id"
    },
    ...
  ],
  message: "Subscribers fetched successfully"
}

What happens?
1. Find all subscriptions where channel = specified channel_id
2. Populate subscriber details
3. Count total subscribers
4. Return array of subscribers
```

### 5.8 Dashboard Endpoints 📊

#### Get Channel Statistics

```
GET /api/v1/dashboard/stats

HEADERS (Required):
{
  Authorization: "Bearer <access_token>"
}

RESPONSE (Success - 200):
{
  statusCode: 200,
  data: {
    totalVideos: 25,
    totalViews: 50000,
    totalSubscribers: 1500,
    totalLikes: 10000
  },
  message: "Dashboard stats fetched successfully"
}

What happens?
1. Verify JWT token
2. Get current user's videos
3. Sum up total views across all videos
4. Count total subscribers
5. Count total likes on all videos
6. Return statistics
```

---

## 6. Request/Response Flow

### Complete Request Lifecycle

Let's trace what happens when a user **logs in**:

```
1️⃣  CLIENT SENDS REQUEST
    POST /api/v1/users/login
    BODY: {
      username: "john_doe",
      password: "securePass123"
    }
    ↓
    ↓

2️⃣  EXPRESS MIDDLEWARE (app.js)
    - Parse JSON body
    - Initialize request/response objects
    - Attach properties for tracking
    ↓
    ↓

3️⃣  ROUTE HANDLER (user.routes.js)
    - Route: POST /api/v1/users/login
    - Calls: controller function
    - Wraps in asyncHandler for error catching
    ↓
    ↓

4️⃣  CONTROLLER FUNCTION (user.controller.js - loginUser)
    Step A: Destructure username and password from req.body

    Step B: Validate input
    if (!username || !email || !password) {
      throw new ApiError(400, "username and password required")
    }

    Step C: Query database for user
    const user = await User.findOne({
      $or: [{ username }, { email: username }]
    })
    if (!user) {
      throw new ApiError(404, "User not found")
    }

    Step D: Verify password
    const isPasswordCorrect = await user.isPasswordCorrect(password)
    if (!isPasswordCorrect) {
      throw new ApiError(401, "Invalid password")
    }

    Step E: Generate tokens
    const accessToken = user.generateAccessToken()
    const refreshToken = user.generateRefreshToken()

    Step F: Save refreshToken to database
    user.refreshToken = refreshToken
    await user.save()

    Step G: Create response object
    const loggedInUser = await User.findById(user._id).select(
      "-password -refreshToken"
    )

    Step H: Set cookies
    res.cookie("accessToken", accessToken, cookieOptions)
    res.cookie("refreshToken", refreshToken, cookieOptions)

    Step I: Send response
    res.status(200).json(
      new ApiResponse(
        200,
        { user: loggedInUser, accessToken, refreshToken },
        "User logged in successfully"
      )
    )
    ↓
    ↓

5️⃣  RESPONSE OBJECT FORMATTING (utils/ApiResponse.js)
    {
      statusCode: 200,
      data: { user, accessToken, refreshToken },
      message: "User logged in successfully",
      success: true  // Auto-calculated
    }
    ↓
    ↓

6️⃣  SEND TO CLIENT
    HTTP 200 OK
    Content-Type: application/json
    Set-Cookie: accessToken=...
    Set-Cookie: refreshToken=...

    {
      "statusCode": 200,
      "data": {
        "user": {
          "_id": "123abc",
          "username": "john_doe",
          "email": "john@example.com",
          "avatar": "https://..."
        },
        "accessToken": "eyJhbGci...",
        "refreshToken": "eyJhbGci..."
      },
      "message": "User logged in successfully",
      "success": true
    }
```

### Error Flow Example

What if the password is wrong?

```
1️⃣  CLIENT SENDS LOGIN REQUEST
    POST /api/v1/users/login
    { username: "john_doe", password: "wrongPassword" }
    ↓
    ↓

2️⃣  CONTROLLER EXECUTES
    Finds user ✅
    Compares password ❌ (WRONG!)
    Throws error:
    throw new ApiError(401, "Invalid password")
    ↓
    ↓

3️⃣  asyncHandler CATCHES ERROR
    The asyncHandler wrapper catches the thrown error
    and passes it to next(error)
    ↓
    ↓

4️⃣  ERROR MIDDLEWARE (in app.js)
    Receives error from asyncHandler
    Checks if it's ApiError:
    if (error instanceof ApiError) {
      res.status(error.statusCode).json({
        statusCode: error.statusCode,
        data: null,
        message: error.message,
        success: false,
        errors: error.errors
      })
    }
    ↓
    ↓

5️⃣  SEND ERROR RESPONSE TO CLIENT
    HTTP 401 Unauthorized

    {
      "statusCode": 401,
      "data": null,
      "message": "Invalid password",
      "success": false,
      "errors": []
    }
```

---

## 7. Authentication System

### How Authentication Works

Authentication = **Proving you are who you claim to be**

Think of it like airport security:

1. You show your passport (login with credentials)
2. They verify it's really you (password checked against hash)
3. You get a boarding pass (receive JWT token)
4. You use boarding pass to access plane (use JWT for future requests)
5. Boarding pass expires after flight (JWT expires after 15 min)
6. You get a special card for getting another boarding pass (refresh token)

### JWT (JSON Web Token) Explained

**What is JWT?**
A string that contains:

- Header: Algorithm used (usually HS256)
- Payload: Data (user ID, expiry date, etc.)
- Signature: Proof it wasn't tampered with

**Format**: `header.payload.signature`

**Example**:

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
```

### Token Flow Diagram

```
┌─────────────┐
│   CLIENT    │
└──────┬──────┘
       │
       │ POST /login (username + password)
       ▼
┌──────────────────────┐
│      SERVER          │
│  - Verify password   │
│  - Generate JWT      │  ACCESS TOKEN (15 min)
│  - Generate REFRESH  │  REFRESH TOKEN (7 days)
└──────┬───────────────┘
       │
       │ Return tokens + set cookies
       ▼
┌─────────────┐
│   CLIENT    │
│   Stores:   │
│   - Access  │
│   - Refresh │
└──────┬──────┘
       │
       │ Make request with ACCESS TOKEN
       │ GET /api/v1/videos
       │ Header: Authorization: Bearer <access_token>
       ▼
┌──────────────────────┐
│      SERVER          │
│  - Verify JWT        │
│  - Check expiry      │  ✅ VALID (< 15 min old)
│  - Continue request  │
└────────────┬─────────┘
             │
             │ Return video data
             ▼
          ✅ SUCCESS

----------- AFTER 15 MINUTES -----------

       │ Access token EXPIRED
       │ Make request with old token
       ▼
┌──────────────────────┐
│      SERVER          │
│  - Verify JWT        │
│  - Check expiry      │  ❌ EXPIRED
│  - Send error        │
└────────────┬─────────┘
             │
             │ 401 Unauthorized
             ▼
        ❌ TOKEN EXPIRED

       │ CLIENT detects 401
       │ POST /refresh-token
       │ Body: { refreshToken }
       ▼
┌──────────────────────┐
│      SERVER          │
│  - Verify refresh    │
│  - Check DB copy     │
│  - Generate new JWT  │
└────────────┬─────────┘
             │
             │ Return new access token
             ▼
        ✅ NEW TOKEN RECEIVED

       │ Now use new access token
       │ for future requests
       ▼
```

### Password Hashing with bcrypt

**Why hash passwords?**
If database is hacked, hackers get only hashed passwords, not actual passwords!

**How bcrypt works:**

```
PASSWORD: "securePass123"
                ↓
          bcrypt.hash()
                ↓
HASHED: $2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvWFm
        (unreversible - can't get original password back)
```

**When logging in:**

```
USER ENTERS: "securePass123"
             ↓
        bcrypt.compare()
             ↓
COMPARE WITH HASHED from database
             ↓
    Match? ✅ YES → Login successful
    Match? ❌ NO  → Login failed
```

### Access Token vs Refresh Token

| Feature         | Access Token            | Refresh Token             |
| --------------- | ----------------------- | ------------------------- |
| **Purpose**     | Prove you're logged in  | Get new access token      |
| **Expiry**      | 15 minutes              | 7 days                    |
| **Usage**       | Every API request       | When access expires       |
| **Stored**      | Browser memory (secure) | HTTP-only cookie          |
| **Attack Risk** | Lower (short-lived)     | Higher (long-lived)       |
| **Solution**    | If leaked: Wait 15 min  | If leaked: Revoke from DB |

### Logout Process

```
USER CLICKS LOGOUT

1. DELETE refresh token from database
   └─ Makes old refresh token useless

2. CLEAR cookies
   └─ Browser forgets tokens

3. CLEAR local storage (if app stores token there)
   └─ No copy of tokens anywhere

Result: User cannot make authenticated requests
```

---

## 8. File Upload System

### File Upload Flow

```
┌─────────────────────────────────────────────────────────────┐
│ CLIENT SELECTS FILE (avatar.jpg)                            │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ POST /api/v1/users/avatar
                     │ Content-Type: multipart/form-data
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ EXPRESS SERVER                                              │
│ Middleware: multer                                          │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ 1. Receive file
                     │ 2. Generate unique filename
                     │    Filename: timestamp_originalName
                     │    1721580932455_avatar.jpg
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ LOCAL FILESYSTEM (./public/temp/)                           │
│ Temporary storage:                                          │
│ /public/temp/1721580932455_avatar.jpg                       │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ File path passed to controller
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ CONTROLLER (user.controller.js)                             │
│ Function: updateUserAvatar                                  │
│                                                              │
│ Code:                                                       │
│ const localFilePath = req.file.path                         │
│ const avatar = await uploadOnCloudinary(localFilePath)      │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ Call cloudinary utility
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ CLOUDINARY UTILITY (utils/cloudinary.js)                    │
│ Function: uploadOnCloudinary                                │
│                                                              │
│ 1. Configure Cloudinary client with API credentials         │
│ 2. Call: cloudinary.uploader.upload(localFilePath, {        │
│      resource_type: "auto",  // Detect file type             │
│      folder: "/users"        // Save in /users folder        │
│    })                                                        │
│ 3. Returns:                                                  │
│    {                                                        │
│      url: "https://cloudinary.com/.../avatar.jpg",          │
│      public_id: "users/avatar_abc123"                       │
│    }                                                        │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ Upload to cloud
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ CLOUDINARY SERVERS (Cloud Storage)                          │
│ File now hosted permanently:                                │
│ https://res.cloudinary.com/.../avatar.jpg                   │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ Return URL
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ CLOUDINARY UTILITY                                          │
│ Delete temp file:                                           │
│ fs.unlink(localFilePath)                                    │
│ └─ /public/temp/1721580932455_avatar.jpg deleted ✅         │
│                                                              │
│ Return URL to controller                                    │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ URL: "https://cloudinary.com/.../avatar.jpg"
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ CONTROLLER (Back in updateUserAvatar)                       │
│                                                              │
│ 1. Delete old avatar from Cloudinary (if exists)           │
│    cloudinary.uploader.destroy(oldPublicId)                │
│                                                              │
│ 2. Update user in database:                                │
│    user.avatar = avatar.url                                │
│    await user.save()                                       │
│                                                              │
│ 3. Return updated user                                     │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ Send response
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ CLIENT                                                      │
│ Receives:                                                   │
│ {                                                           │
│   statusCode: 200,                                         │
│   data: {                                                   │
│     avatar: "https://cloudinary.com/.../avatar.jpg"         │
│   },                                                        │
│   message: "Avatar updated successfully"                   │
│ }                                                          │
└─────────────────────────────────────────────────────────────┘
```

### Why Cloudinary Instead of Local Storage?

| Aspect            | Local Server                  | Cloudinary ☁️         |
| ----------------- | ----------------------------- | --------------------- |
| **Storage Space** | Limited disk                  | Unlimited             |
| **Speed**         | Only from server              | CDN globally fast     |
| **Reliability**   | If server crashes, files lost | Always accessible     |
| **Bandwidth**     | Server bandwidth used         | Cloudinary handles it |
| **Cost**          | Expensive (servers + storage) | Pay-per-use (cheap)   |
| **Scaling**       | Difficult as app grows        | Automatic scaling     |

### Multer Configuration

**Location**: `src/middlewares/multer.middleware.js`

```javascript
const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, './public/temp/')  // Where to store temp files
    },
    filename: (req, file, cb) => {
      cb(null, Date.now() + file.originalname)  // Unique filename
    }
  })
})

// Usage in routes:
router.patch("/avatar", upload.single("avatar"), verifyJWT, updateUserAvatar)
                        └─ Expects 1 file in "avatar" field
```

---

## 9. Error Handling

### Error Handling Architecture

```
┌──────────────────────────────────────┐
│  Error Thrown in Controller          │
│  throw new ApiError(401, "...")      │
└──────────┬───────────────────────────┘
           │
           │ Caught by asyncHandler
           ▼
┌──────────────────────────────────────┐
│  asyncHandler wrapper                │
│  Calls: next(error)                  │
└──────────┬───────────────────────────┘
           │
           │ Error passed to middleware
           ▼
┌──────────────────────────────────────┐
│  Error Middleware (app.js)           │
│  Formats error response              │
│  Sends to client                     │
└──────────────────────────────────────┘
```

### ApiError Class

**Location**: `src/utils/ApiError.js`

```javascript
class ApiError extends Error {
  constructor(statusCode, message, errors = [], stack = "") {
    super(message);
    this.statusCode = statusCode; // 400, 401, 404, 500, etc.
    this.data = null; // No data in error response
    this.message = message; // Error description
    this.success = false; // Mark as failed
    this.errors = errors; // Array of detailed errors
  }
}

// Usage:
throw new ApiError(400, "Invalid input", ["username is required"]);
throw new ApiError(401, "Unauthorized", ["Token expired"]);
throw new ApiError(404, "User not found", []);
```

### asyncHandler Wrapper

**Location**: `src/utils/asyncHandler.js`

```javascript
const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err)); // If error, pass to error middleware
  };
};

// Before asyncHandler (manual error handling):
const loginUser = async (req, res) => {
  try {
    // ... 50 lines of code ...
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// With asyncHandler (automatic error handling):
const loginUser = asyncHandler(async (req, res) => {
  // ... 50 lines of code ...
  // Any error automatically caught and formatted!
});
```

### Common HTTP Status Codes

| Code    | Meaning                            | Example                           |
| ------- | ---------------------------------- | --------------------------------- |
| **200** | OK - Success                       | Login successful                  |
| **201** | Created - New resource created     | User registered                   |
| **400** | Bad Request - Invalid input        | Missing required field            |
| **401** | Unauthorized - Not authenticated   | Token invalid                     |
| **403** | Forbidden - No permission          | Can't delete another user's video |
| **404** | Not Found - Resource doesn't exist | Video ID doesn't exist            |
| **409** | Conflict - Data conflict           | Username already taken            |
| **500** | Server Error - Unexpected error    | Database connection failed        |

### Error Response Format

```javascript
// Success Response
{
  statusCode: 200,
  data: { user: {...} },
  message: "User logged in successfully",
  success: true
}

// Error Response
{
  statusCode: 401,
  data: null,
  message: "Invalid password",
  success: false,
  errors: ["Password does not match"]
}
```

---

## 10. Code Structure & Organization

### MVC Pattern Breakdown

**Model** = Database layer (how data is stored)
**View** = (Not used in API - client shows this)
**Controller** = Business logic layer (what to do with data)

### Typical Controller Function Structure

```javascript
// Example: updateUserAvatar

const updateUserAvatar = asyncHandler(async (req, res) => {
  // 1️⃣  VALIDATION
  if (!req.file) {
    throw new ApiError(400, "Avatar file is required");
  }

  // 2️⃣  GET DATA FROM REQUEST
  const avatarLocalPath = req.file.path;
  const user = req.user; // From auth middleware

  // 3️⃣  DELETE OLD DATA (if exists)
  if (user.avatar) {
    await deleteFromCloudinary(user.avatar);
  }

  // 4️⃣  PROCESS & UPLOAD
  const avatar = await uploadOnCloudinary(avatarLocalPath);

  // 5️⃣  UPDATE DATABASE
  user.avatar = avatar.url;
  await user.save({ validateBeforeSave: false });

  // 6️⃣  GET UPDATED DATA
  const updatedUser = await User.findById(user._id).select("-password");

  // 7️⃣  SEND RESPONSE
  return res
    .status(200)
    .json(new ApiResponse(200, updatedUser, "Avatar updated successfully"));
});
```

### Typical Route Structure

```javascript
// user.routes.js

import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import {
  registerUser,
  loginUser,
  logoutUser,
  updateUserAvatar,
} from "../controllers/user.controller.js";

const router = Router();

// Public routes (no auth needed)
router.post(
  "/register",
  upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "coverImage", maxCount: 1 },
  ]),
  registerUser
);

router.post("/login", loginUser);

// Protected routes (need JWT)
router.post("/logout", verifyJWT, logoutUser);
router.patch("/avatar", verifyJWT, upload.single("avatar"), updateUserAvatar);

export default router;
```

### Middleware Chain Example

When request arrives at `PATCH /api/v1/users/avatar`:

```
Request
  ↓
Express Middleware (parse JSON, etc.)
  ↓
multer.single("avatar")          ← Extract file from form
  ↓
verifyJWT                        ← Check if user logged in
  ↓
updateUserAvatar (controller)    ← Business logic
  ↓
asyncHandler                     ← Catch errors
  ↓
Response

If error at any step → goes to error middleware
```

### Request Object (req) Properties

```javascript
req.user; // Current user (from auth middleware)
req.body; // JSON data from request
req.params; // URL parameters: /videos/:videoId
// req.params.videoId = "123abc"
req.query; // Search parameters: /videos?page=1&limit=10
// req.query.page = "1"
// req.query.limit = "10"
req.file; // Uploaded file (from multer)
// req.file.path = "./public/temp/123_avatar.jpg"
req.files; // Multiple files
req.headers; // HTTP headers (Authorization, Content-Type, etc.)
req.cookies; // HTTP cookies
```

### Response Object (res) Methods

```javascript
res.status(200); // Set HTTP status code
res.json(data); // Send JSON response
res.cookie(name, value, options); // Set cookie
res.send("text"); // Send text response
res.redirect("/path"); // Redirect to another URL
```

---

## 🎯 Quick Reference: Common Patterns

### Pagination

```javascript
// In controller:
const page = req.query.page || 1;
const limit = req.query.limit || 10;
const skip = (page - 1) * limit;

const videos = await Video.find()
  .limit(limit)
  .skip(skip)
  .sort({ createdAt: -1 });

// Response includes:
// - docs: actual data
// - page, limit, totalPages
// - hasNextPage, hasPrevPage
```

### Filtering & Searching

```javascript
// Search by title or description
const query = req.query.query || "";

const videos = await Video.find({
  $or: [
    { title: { $regex: query, $options: "i" } }, // i = case-insensitive
    { description: { $regex: query, $options: "i" } },
  ],
});
```

### Population (Include Related Data)

```javascript
// Before: Only video creator ID
const video = await Video.findById(videoId);
// { _id: "v1", title: "JS", owner: "u1" }

// After: Full creator details
const video = await Video.findById(videoId).populate("owner");
// { _id: "v1", title: "JS", owner: { _id: "u1", username: "john", ... } }
```

### Selecting Fields (Include/Exclude)

```javascript
// Exclude password and token
const user = await User.findById(userId).select("-password -refreshToken");
// Returns all fields except password & refreshToken

// Include only specific fields
const user = await User.findById(userId).select("username email avatar");
// Returns only these 3 fields
```

---

## 🚀 What's Next: Building Each Feature

### 1. Video Upload Feature

- Create video document
- Upload files to Cloudinary
- Store metadata in DB
- Handle errors

### 2. Comment System

- Add comment to video
- Get paginated comments
- Update/Delete comments
- Count likes per comment

### 3. Like/Unlike Feature

- Polymorphic likes (video, comment, tweet)
- Toggle like on/off
- Count likes
- Get liked content

### 4. Playlist Management

- Create playlist
- Add/remove videos
- Get user playlists
- Count videos in each

### 5. Subscription System

- Follow/unfollow users
- Get subscribers list
- Get subscribed channels
- Show subscriber count

### 6. Dashboard Analytics

- Total videos
- Total views
- Total subscribers
- Most liked videos

---

## 📚 Learning Summary

### Key Concepts You've Learned

✅ **MVC Architecture** - Separation of concerns
✅ **Database Modeling** - Relationships & schemas
✅ **REST APIs** - HTTP methods & status codes
✅ **Authentication** - JWT tokens & refresh flow
✅ **File Uploads** - Multer & Cloudinary
✅ **Error Handling** - Consistent error formatting
✅ **Middleware** - Intercept & process requests
✅ **Async/Await** - Handle asynchronous operations

### Recommended Study Order

1. **User Model & Authentication** (Foundation)
2. **Video Upload & Management** (Core feature)
3. **Comments & Likes** (Social features)
4. **Playlists** (User organization)
5. **Subscriptions** (Social graph)
6. **Dashboard** (Analytics)

---

## 🎓 Practice Challenges

### Challenge 1: Add Watch Time Tracking

Track how long users watch each video

### Challenge 2: Video Analytics

Show video owner: views per day, likes, comments count

### Challenge 3: Recommendation System

Suggest videos based on watch history

### Challenge 4: Search Filters

Filter videos by duration, upload date, view count

### Challenge 5: User Notifications

Notify users when someone: subscribes, likes their video, comments

---

## 11. Postman Testing Guide - Industry Standard

### What is Postman?

**Postman** is an API testing tool that allows you to:

- Send HTTP requests to your server
- Test all endpoints without writing frontend code
- Organize tests in collections
- Automate testing with scripts
- Generate API documentation
- Share tests with team members

Think of it as a **browser for APIs** - you can make any HTTP request and see the response.

---

### Installation & Setup

#### Step 1: Download & Install Postman

1. Go to [postman.com](https://www.postman.com/downloads/)
2. Download for your OS (Windows/Mac/Linux)
3. Install and launch Postman
4. Create a free account (optional but recommended)

#### Step 2: Create Environment Variables

Environment variables store values that change (like access tokens, base URLs).

**Why?** Instead of hardcoding `http://localhost:8000` everywhere, use `{{BASE_URL}}`

**How to Create:**

1. Top-left: Click **Environments** → **Create**
2. Name: `YouTube Clone Local`
3. Add Variables:

```
VARIABLE              INITIAL VALUE              CURRENT VALUE
─────────────────────────────────────────────────────────────
BASE_URL              http://localhost:8000      http://localhost:8000
ACCESS_TOKEN          (leave empty)              (will auto-fill after login)
REFRESH_TOKEN         (leave empty)              (will auto-fill after login)
VIDEO_ID              (leave empty)              (will auto-fill after upload)
COMMENT_ID            (leave empty)              (will auto-fill after comment)
PLAYLIST_ID           (leave empty)              (will auto-fill after create)
CURRENT_USER_ID       (leave empty)              (will auto-fill after login)
```

**Usage in Requests:**

- URL: `{{BASE_URL}}/api/v1/users/login`
- Header: `Authorization: Bearer {{ACCESS_TOKEN}}`

#### Step 3: Create Collections

Collections organize related requests.

**How to Create:**

1. Left sidebar: **Collections** → **New Collection**
2. Name: `YouTube Clone API`
3. Add folders for each feature:
   - Authentication
   - User Management
   - Videos
   - Comments
   - Likes
   - Playlists
   - Subscriptions
   - Dashboard

---

### Testing Workflow (Step-by-Step)

#### Phase 1: Health Check (Server Status)

**Purpose**: Verify server is running

**Request 1: Health Check**

```
Method:   GET
URL:      {{BASE_URL}}/api/v1/healthcheck
Headers:  None
Body:     None
```

**Expected Response (200):**

```json
{
  "statusCode": 200,
  "data": {},
  "message": "OK",
  "success": true
}
```

**❌ Troubleshooting:**

- If error: Check if server is running (`npm run dev`)
- If 404: Check BASE_URL and endpoint path

---

#### Phase 2: User Authentication (Critical Foundation)

**Request 1: Register New User**

```
Method:   POST
URL:      {{BASE_URL}}/api/v1/users/register
Headers:  Content-Type: multipart/form-data
Body:     form-data (NOT JSON)

Fields:
- username: john_doe
- email: john@example.com
- fullName: John Doe
- password: SecurePass123
- confirmPassword: SecurePass123
- avatar: (select an image file)
- coverImage: (select an image file) - optional
```

**What to Check:**

- ✅ Status code 201
- ✅ Response has user data
- ✅ No password in response
- ✅ Avatar URL is from Cloudinary

**Expected Response (201):**

```json
{
  "statusCode": 201,
  "data": {
    "_id": "64f3b2c1a8f9e2d5c1b3a4f5",
    "username": "john_doe",
    "email": "john@example.com",
    "fullName": "John Doe",
    "avatar": "https://res.cloudinary.com/.../avatar.jpg",
    "coverImage": "https://res.cloudinary.com/.../cover.jpg"
  },
  "message": "User registered successfully",
  "success": true
}
```

**Request 2: Login User**

```
Method:   POST
URL:      {{BASE_URL}}/api/v1/users/login
Headers:  Content-Type: application/json
Body:     JSON

{
  "username": "john_doe",
  "password": "SecurePass123"
}
```

**⚡ IMPORTANT - Save Tokens Automatically:**

After login, you need to save tokens for future requests. Use **Tests** tab:

```javascript
// Paste this in Tests tab of login request
if (pm.response.code === 200) {
  var jsonData = pm.response.json();
  pm.environment.set("ACCESS_TOKEN", jsonData.data.accessToken);
  pm.environment.set("REFRESH_TOKEN", jsonData.data.refreshToken);
  pm.environment.set("CURRENT_USER_ID", jsonData.data.user._id);
}
```

Now `{{ACCESS_TOKEN}}` will auto-fill!

**Expected Response (200):**

```json
{
  "statusCode": 200,
  "data": {
    "user": {
      "_id": "64f3b2c1a8f9e2d5c1b3a4f5",
      "username": "john_doe",
      "email": "john@example.com",
      "avatar": "https://res.cloudinary.com/.../avatar.jpg"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "User logged in successfully",
  "success": true
}
```

**Request 3: Get Current User (Test JWT)**

```
Method:   GET
URL:      {{BASE_URL}}/api/v1/users/current-user
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
Body:     None
```

**What This Tests:**

- ✅ JWT token is valid
- ✅ Server recognizes authenticated user
- ✅ User data is returned correctly

---

#### Phase 3: User Profile Management

**Request 1: Update Account Details**

```
Method:   PATCH
URL:      {{BASE_URL}}/api/v1/users/update-account
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
          Content-Type: application/json
Body:     JSON

{
  "fullName": "John Updated Doe",
  "email": "newemail@example.com"
}
```

**Request 2: Update Avatar**

```
Method:   PATCH
URL:      {{BASE_URL}}/api/v1/users/avatar
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
Body:     form-data

Fields:
- avatar: (select new image file)
```

**Request 3: Change Password**

```
Method:   PATCH
URL:      {{BASE_URL}}/api/v1/users/change-password
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
          Content-Type: application/json
Body:     JSON

{
  "oldPassword": "SecurePass123",
  "newPassword": "NewPass456",
  "newPasswordConfirm": "NewPass456"
}
```

---

#### Phase 4: Video Management

**Request 1: Publish Video**

```
Method:   POST
URL:      {{BASE_URL}}/api/v1/videos
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
Body:     form-data

Fields:
- title: My First JavaScript Tutorial
- description: Learn JavaScript from scratch
- videoFile: (select a video file)
- thumbnail: (select an image file)
```

**💡 Pro Tip - Save Video ID:**

Add to Tests tab:

```javascript
if (pm.response.code === 201) {
  var jsonData = pm.response.json();
  pm.environment.set("VIDEO_ID", jsonData.data._id);
}
```

**Request 2: Get All Videos**

```
Method:   GET
URL:      {{BASE_URL}}/api/v1/videos?page=1&limit=10&sortBy=createdAt&sortType=desc
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

**Request 3: Get Video by ID**

```
Method:   GET
URL:      {{BASE_URL}}/api/v1/videos/{{VIDEO_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

**✅ What to check:**

- Views should increment each time
- Video is added to watch history
- Owner info is populated

**Request 4: Update Video**

```
Method:   PATCH
URL:      {{BASE_URL}}/api/v1/videos/{{VIDEO_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
Body:     form-data

Fields:
- title: Updated Title
- description: Updated Description
- thumbnail: (new image - optional)
```

**Request 5: Toggle Publish Status**

```
Method:   PATCH
URL:      {{BASE_URL}}/api/v1/videos/toggle/publish/{{VIDEO_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

**Request 6: Delete Video**

```
Method:   DELETE
URL:      {{BASE_URL}}/api/v1/videos/{{VIDEO_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

---

#### Phase 5: Comments System

**Request 1: Add Comment**

```
Method:   POST
URL:      {{BASE_URL}}/api/v1/comments/{{VIDEO_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
          Content-Type: application/json
Body:     JSON

{
  "content": "Great video! Very informative."
}
```

**Save Comment ID:**

```javascript
if (pm.response.code === 201) {
  var jsonData = pm.response.json();
  pm.environment.set("COMMENT_ID", jsonData.data._id);
}
```

**Request 2: Get Video Comments**

```
Method:   GET
URL:      {{BASE_URL}}/api/v1/comments/{{VIDEO_ID}}?page=1&limit=20
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

**Request 3: Update Comment**

```
Method:   PATCH
URL:      {{BASE_URL}}/api/v1/comments/c/{{COMMENT_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
          Content-Type: application/json
Body:     JSON

{
  "content": "Updated comment text"
}
```

**Request 4: Delete Comment**

```
Method:   DELETE
URL:      {{BASE_URL}}/api/v1/comments/c/{{COMMENT_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

---

#### Phase 6: Like System

**Request 1: Like Video**

```
Method:   POST
URL:      {{BASE_URL}}/api/v1/likes/toggle/v/{{VIDEO_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

**✅ Expected Behavior:**

- First request: Creates like (returns like object)
- Second request: Deletes like (unlike)
- Third request: Creates like again (toggle)

**Request 2: Like Comment**

```
Method:   POST
URL:      {{BASE_URL}}/api/v1/likes/toggle/c/{{COMMENT_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

**Request 3: Get Liked Videos**

```
Method:   GET
URL:      {{BASE_URL}}/api/v1/likes/videos
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

---

#### Phase 7: Playlist Management

**Request 1: Create Playlist**

```
Method:   POST
URL:      {{BASE_URL}}/api/v1/playlist
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
          Content-Type: application/json
Body:     JSON

{
  "name": "My Favorites",
  "description": "My favorite JavaScript videos"
}
```

**Save Playlist ID:**

```javascript
if (pm.response.code === 201) {
  var jsonData = pm.response.json();
  pm.environment.set("PLAYLIST_ID", jsonData.data._id);
}
```

**Request 2: Add Video to Playlist**

```
Method:   PATCH
URL:      {{BASE_URL}}/api/v1/playlist/add/{{VIDEO_ID}}/{{PLAYLIST_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

**Request 3: Get User's Playlists**

```
Method:   GET
URL:      {{BASE_URL}}/api/v1/playlist/user/{{CURRENT_USER_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

**Request 4: Get Playlist by ID**

```
Method:   GET
URL:      {{BASE_URL}}/api/v1/playlist/{{PLAYLIST_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

**Request 5: Remove Video from Playlist**

```
Method:   PATCH
URL:      {{BASE_URL}}/api/v1/playlist/remove/{{VIDEO_ID}}/{{PLAYLIST_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

**Request 6: Update Playlist**

```
Method:   PATCH
URL:      {{BASE_URL}}/api/v1/playlist/{{PLAYLIST_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
          Content-Type: application/json
Body:     JSON

{
  "name": "Updated Playlist Name",
  "description": "Updated description"
}
```

**Request 7: Delete Playlist**

```
Method:   DELETE
URL:      {{BASE_URL}}/api/v1/playlist/{{PLAYLIST_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

---

#### Phase 8: Subscription System

**Request 1: Subscribe to Channel**

First, create a second user account:

```
POST /api/v1/users/register
(Register as "jane_doe")

Then save her user ID from response:
CHANNEL_USER_ID = jane's _id
```

Now subscribe as john:

```
Method:   POST
URL:      {{BASE_URL}}/api/v1/subscriptions/c/{{CHANNEL_USER_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

**Request 2: Get Channel Subscribers**

```
Method:   GET
URL:      {{BASE_URL}}/api/v1/subscriptions/u/{{CHANNEL_USER_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

**Request 3: Get Subscribed Channels**

```
Method:   GET
URL:      {{BASE_URL}}/api/v1/subscriptions/c/{{CHANNEL_USER_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

**Request 4: Unsubscribe (Toggle)**

```
Method:   POST
URL:      {{BASE_URL}}/api/v1/subscriptions/c/{{CHANNEL_USER_ID}}
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

---

#### Phase 9: Dashboard Analytics

**Request 1: Get Channel Stats**

```
Method:   GET
URL:      {{BASE_URL}}/api/v1/dashboard/stats
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

**Expected Response:**

```json
{
  "statusCode": 200,
  "data": {
    "totalVideos": 5,
    "totalViews": 2500,
    "totalSubscribers": 150,
    "totalLikes": 350
  },
  "message": "Dashboard stats fetched successfully",
  "success": true
}
```

**Request 2: Get Channel Videos**

```
Method:   GET
URL:      {{BASE_URL}}/api/v1/dashboard/videos
Headers:  Authorization: Bearer {{ACCESS_TOKEN}}
```

---

### Testing Best Practices (Industry Standard)

#### 1. **Test Organization Structure**

```
YouTube Clone API
├── 01-Health-Check
├── 02-Authentication
│   ├── Register User
│   ├── Login User
│   ├── Get Current User
│   └── Logout User
├── 03-User-Profile
│   ├── Update Account
│   ├── Update Avatar
│   └── Change Password
├── 04-Videos
│   ├── Publish Video
│   ├── Get All Videos
│   ├── Get Single Video
│   ├── Update Video
│   └── Delete Video
└── ... (other features)
```

**Why?** Easy to navigate and test features in order.

#### 2. **Use Postman Tests for Assertions**

Every request should have test scripts:

```javascript
// Status code test
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

// Response structure test
pm.test("Response has required fields", function () {
  var jsonData = pm.response.json();
  pm.expect(jsonData).to.have.property("statusCode");
  pm.expect(jsonData).to.have.property("data");
  pm.expect(jsonData).to.have.property("message");
  pm.expect(jsonData).to.have.property("success");
});

// Data validation test
pm.test("Success should be true", function () {
  var jsonData = pm.response.json();
  pm.expect(jsonData.success).to.equal(true);
});

// Field type test
pm.test("Status code is number", function () {
  var jsonData = pm.response.json();
  pm.expect(typeof jsonData.statusCode).to.equal("number");
});
```

#### 3. **Use Pre-request Scripts for Setup**

```javascript
// Before login request, verify username exists
if (!pm.environment.get("username")) {
  pm.environment.set("username", "john_doe");
}

// Log the request
console.log("Making request to: " + pm.request.url);
```

#### 4. **Error Testing - Check Negative Cases**

**Request: Login with Wrong Password**

```
Method:   POST
URL:      {{BASE_URL}}/api/v1/users/login
Body:
{
  "username": "john_doe",
  "password": "WrongPassword"
}
```

**Tests:**

```javascript
pm.test("Returns 401 status for wrong password", function () {
  pm.response.to.have.status(401);
});

pm.test("Error message is descriptive", function () {
  var jsonData = pm.response.json();
  pm.expect(jsonData.message).to.include("Invalid");
});

pm.test("Success is false on error", function () {
  var jsonData = pm.response.json();
  pm.expect(jsonData.success).to.equal(false);
});
```

#### 5. **Test Different Scenarios**

| Scenario          | Expected        | Test                       |
| ----------------- | --------------- | -------------------------- |
| **Valid Request** | 200 OK          | Success = true             |
| **Invalid Input** | 400 Bad Request | Error message              |
| **Unauthorized**  | 401 No Token    | Must include token         |
| **Forbidden**     | 403 Not Owner   | Can't edit others' content |
| **Not Found**     | 404 ID Invalid  | Resource doesn't exist     |

#### 6. **Document Everything**

**Add Description to Each Request:**

```
Description:
Testing user login with valid credentials.
Expected: Returns access token and refresh token.
Status: Should be 200.
Notes: Tokens saved to environment variables.
```

#### 7. **Use Collections for Documentation**

Postman Collections can be exported and shared:

```
1. Right-click Collection → Export
2. Choose version v2.1
3. Share with team
4. They can import and use
```

#### 8. **Test Response Time Performance**

```javascript
pm.test("Response time is under 500ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(500);
});

pm.test("Response time is under 1000ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(1000);
});
```

#### 9. **Use Runner for Automated Testing**

**Run all tests automatically:**

1. Top-right: **Runner**
2. Select Collection: `YouTube Clone API`
3. Select Environment: `YouTube Clone Local`
4. Click **Run**
5. Watch all tests execute
6. Get report with pass/fail

#### 10. **Common Errors & Solutions**

| Error                     | Cause                      | Solution                           |
| ------------------------- | -------------------------- | ---------------------------------- |
| **401 Unauthorized**      | Token missing/invalid      | Check Bearer token syntax          |
| **404 Not Found**         | Wrong URL/ID               | Verify BASE_URL and IDs            |
| **400 Bad Request**       | Invalid data               | Check JSON syntax, required fields |
| **Connection Refused**    | Server not running         | Start server: `npm run dev`        |
| **CORS Error**            | Server allows wrong origin | Check CORS_ORIGIN in .env          |
| **413 Payload Too Large** | File too big               | Use smaller files                  |

---

### Complete Test Checklist

```
✅ AUTHENTICATION TESTS
  ☐ Register new user (201)
  ☐ Register duplicate user (409 Conflict)
  ☐ Login with correct password (200)
  ☐ Login with wrong password (401)
  ☐ Login non-existent user (404)
  ☐ Get current user (200)
  ☐ Logout user (200)
  ☐ Refresh token (200)
  ☐ Expired token returns 401

✅ USER PROFILE TESTS
  ☐ Update profile (200)
  ☐ Update avatar (200)
  ☐ Update cover image (200)
  ☐ Change password (200)
  ☐ Change to weak password (400)
  ☐ Get user channel (200)
  ☐ Get watch history (200)

✅ VIDEO TESTS
  ☐ Publish video (201)
  ☐ Get all videos (200)
  ☐ Get video by ID (200)
  ☐ Video views increment (✓)
  ☐ Update video (200)
  ☐ Toggle publish (200)
  ☐ Delete video (200)

✅ COMMENT TESTS
  ☐ Add comment (201)
  ☐ Get comments (200)
  ☐ Update comment (200)
  ☐ Delete comment (200)
  ☐ Delete non-owned comment (403)

✅ LIKE TESTS
  ☐ Like video (201)
  ☐ Unlike video (200)
  ☐ Toggle like (works both ways)
  ☐ Like comment (201)
  ☐ Like tweet (201)
  ☐ Get liked videos (200)

✅ PLAYLIST TESTS
  ☐ Create playlist (201)
  ☐ Get playlists (200)
  ☐ Add video to playlist (200)
  ☐ Remove video (200)
  ☐ Update playlist (200)
  ☐ Delete playlist (200)

✅ SUBSCRIPTION TESTS
  ☐ Subscribe to channel (201)
  ☐ Unsubscribe (200)
  ☐ Get subscribers (200)
  ☐ Get subscribed channels (200)

✅ DASHBOARD TESTS
  ☐ Get stats (200)
  ☐ Get videos (200)
  ☐ Stats update correctly
```

---

### Running Tests & Generating Reports

#### Method 1: Collection Runner

```
1. Collections → Select "YouTube Clone API"
2. Click "Runner" (top right)
3. Select Environment
4. Choose iterations (1, 5, 10, etc.)
5. Click "Run YouTube Clone API"
6. View results in real-time
7. Export report as JSON/HTML
```

#### Method 2: Newman (CLI Testing)

Run tests from command line:

```bash
# Install newman
npm install -g newman

# Run collection
newman run "YouTube Clone API.postman_collection.json" \
  -e "YouTube Clone Local.postman_environment.json" \
  --html report.html

# This creates HTML report
```

#### Method 3: CI/CD Integration

Automatic testing in GitHub/GitLab:

```yaml
# .github/workflows/api-tests.yml
name: API Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm install
      - run: npm run dev & # Start server
      - run: npx newman run "collection.json" -e "environment.json"
```

---

### Postman Collaboration Features

#### 1. **Share Collections with Team**

```
1. Create Team Workspace (top-left)
2. Invite team members
3. Upload collection
4. All team members can test
5. Comments on requests
6. Version control
```

#### 2. **Create Shared Environment**

```
1. Team space → Environments
2. Set base URL
3. Share with team
4. Everyone uses same config
```

---

**Congratulations!** 🎉 You now understand the complete YouTube Clone backend architecture AND how to test it professionally!

Remember: Always test your APIs, handle errors gracefully, and keep the code organized!

---

## 12. Complete Beginner's Guide - Building Backend Systems

> **For Absolute Beginners**: This section explains HOW to build backend systems from scratch, step-by-step, with decision-making processes and real-world reasoning.

---

### Understanding Backend Systems - The Real-World Analogy

Think of a **Backend System** like a **Restaurant**:

```
┌─────────────────────────────────────────────────────────────────┐
│                          CUSTOMERS (Frontend)                   │
│                                                                 │
│  Want to order food (send requests), eat, leave reviews        │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ Place order
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                       WAITER (Routes/API)                       │
│                                                                 │
│  Takes order, writes it down, passes to kitchen               │
└────────────────────────────┬────────────────────────────────────┘
                             │ Takes order to kitchen
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      CHEF (Controllers)                         │
│                                                                 │
│  Reads order, gathers ingredients, prepares food              │
└────────────────────────────┬────────────────────────────────────┘
                             │ Checks ingredients list
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    INVENTORY (Database)                         │
│                                                                 │
│  Flour, eggs, oil, vegetables stored in specific places       │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ Return dish
                             ▼
                      SERVES TO CUSTOMER
```

**In this analogy:**

- **Customers** = Frontend (Mobile app, Website)
- **Waiter** = Routes/API endpoints
- **Chef** = Controllers (business logic)
- **Inventory** = Database (data storage)
- **Order format** = Request format
- **Plated food** = Response format

---

### Step-by-Step Process: Building Your First Backend

#### STEP 1: Plan Your System

**Question 1: What problem do I solve?**

- **YouTube Clone**: Users upload videos, watch, comment, like
- **Netflix Clone**: Users stream movies, subscribe, get recommendations
- **Twitter Clone**: Users post tweets, follow, like, retweet
- **Uber Clone**: Users book rides, drivers accept, track location

**Question 2: What data do I need to store?**

For YouTube Clone:

```
Users (who uploads/watches?)
├── username, email, password, avatar
├── created videos
└── watched videos history

Videos (what is shared?)
├── title, description, file
├── who uploaded (owner)
└── view count

Comments (what do users discuss?)
├── text content
├── which video
└── who wrote it

Likes (what do users like?)
├── which video/comment/tweet
└── who liked it
```

**Question 3: What can users do?**

- Register/Login
- Upload videos
- Watch videos
- Comment
- Like content
- Create playlists
- Follow users

**Question 4: What relationships exist?**

- User → Videos (One user, many videos)
- User → Comments (One user, many comments)
- Video → Comments (One video, many comments)
- User → Likes (One user, many likes)

#### STEP 2: Set Up Project Structure

```bash
# Initialize Node.js project
npm init -y

# Install necessary packages
npm install express mongoose bcrypt jsonwebtoken multer dotenv cloudinary

# Create folder structure
mkdir src
mkdir src/models
mkdir src/controllers
mkdir src/routes
mkdir src/middlewares
mkdir src/utils
mkdir src/db
```

**Why each package?**

- `express`: Web framework for creating API
- `mongoose`: Connect to MongoDB and define schemas
- `bcrypt`: Hash passwords securely
- `jsonwebtoken`: Create JWT tokens for authentication
- `multer`: Handle file uploads
- `dotenv`: Load environment variables
- `cloudinary`: Upload files to cloud

#### STEP 3: Design Your Database Models

**Start Simple**: User and Post

```javascript
// Step 1: Basic User Model
const userSchema = {
  username: String,
  email: String,
  password: String  // Will be hashed
}

// Step 2: Basic Post/Video Model
const videoSchema = {
  title: String,
  description: String,
  owner: Reference to User,  // Links to user
  views: Number,
  createdAt: Date
}

// Step 3: Add relationships
// Now ask: What else does a user need?
// - Can upload multiple videos
// - Can watch videos
// - Can comment
// - Can like content

// Step 4: Expand models
const userSchema = {
  username: String,
  email: String,
  password: String,
  videos: [Reference to Video],      // Videos they uploaded
  watchHistory: [Reference to Video], // Videos they watched
  createdAt: Date
}
```

**Key Decision**: Reference vs Embedded?

```
Option 1: REFERENCE (Like a foreign key)
User = { _id: 1, name: "John", videos: [vid1, vid2, vid3] }
Video = { _id: vid1, title: "JS", owner: 1 }
✅ Pros: Flexible, data not duplicated
❌ Cons: Need multiple database queries

Option 2: EMBEDDED (Like nesting)
User = { _id: 1, name: "John", videos: [
  { _id: vid1, title: "JS" },
  { _id: vid2, title: "React" }
]}
✅ Pros: All data in one place, fast queries
❌ Cons: Data duplicated, hard to update

For YouTube Clone: USE REFERENCES
Because:
- Videos can be large
- Avoid duplicating video data
- More flexible when videos change
```

#### STEP 4: Create API Endpoints

**Think: What does the user want to do?**

| User Action      | API Endpoint        | Method | Data                      |
| ---------------- | ------------------- | ------ | ------------------------- |
| Create account   | /api/users/register | POST   | username, email, password |
| Login            | /api/users/login    | POST   | username, password        |
| See my profile   | /api/users/me       | GET    | (just token)              |
| Upload video     | /api/videos         | POST   | title, description, file  |
| Watch video      | /api/videos/:id     | GET    | (video id)                |
| Comment on video | /api/comments       | POST   | video id, comment text    |
| Like video       | /api/likes          | POST   | video id                  |

**Route Design Pattern**:

```
/api/v1/users          - User related
  ├── POST /register   - Create new user
  ├── POST /login      - Login
  ├── GET /me          - Current user
  └── GET /:id         - Get user profile

/api/v1/videos         - Video related
  ├── GET              - List all
  ├── POST             - Upload new
  ├── GET /:id         - Get one
  ├── PATCH /:id       - Update
  └── DELETE /:id      - Delete

/api/v1/comments       - Comment related
  ├── GET              - List comments
  ├── POST             - Add comment
  └── DELETE /:id      - Delete comment
```

#### STEP 5: Implement Authentication

**Why authentication?**
You need to know WHO is making the request.

**Process**:

```
1. User registers → Password hashed → Stored in DB
2. User logs in → Password compared → If match: Generate token
3. Token sent to client
4. Client sends token with every request (proof of identity)
5. Server verifies token → If valid: Process request
```

**Detailed Flow**:

```
REGISTRATION
┌─────────────────────────────────────────┐
│ 1. User provides: username, email, pwd  │
│ 2. Check user not exists               │
│ 3. Hash password with bcrypt:          │
│    password123 → $2b$10$abc...xyz      │
│ 4. Save to database                    │
│ 5. Return success                      │
└─────────────────────────────────────────┘
                    ↓
LOGIN
┌─────────────────────────────────────────┐
│ 1. User provides: username, password    │
│ 2. Find user in database               │
│ 3. Compare password with stored hash:  │
│    bcrypt.compare(                      │
│      userInput: "password123",          │
│      stored: "$2b$10$abc...xyz"         │
│    ) → true/false                      │
│ 4. If match: Generate JWT              │
│    jwt.sign({ userId: 123 })           │
│ 5. Return token to client              │
└─────────────────────────────────────────┘
                    ↓
AUTHENTICATED REQUEST
┌─────────────────────────────────────────┐
│ 1. Client sends:                        │
│    Authorization: Bearer <jwt_token>    │
│ 2. Server verifies JWT signature       │
│ 3. Extracts userId from JWT            │
│ 4. Proceeds with request               │
│ 5. If token invalid: Return 401        │
└─────────────────────────────────────────┘
```

#### STEP 6: Handle File Uploads

**Real scenario**: User uploads a 500MB video

**Problem**:

- Server can't store big files (expensive)
- Need streaming capability
- Multiple users accessing same file

**Solution**: Use cloud storage (Cloudinary)

```
UPLOAD PROCESS
┌─────────────────────────────────────────────────┐
│ 1. User selects video file (500MB)              │
│ 2. Client sends POST /upload with file         │
│ 3. Server receives file → multer saves to      │
│    ./public/temp/ (temporary location)         │
│ 4. Server uploads from temp to Cloudinary      │
│ 5. Cloudinary returns URL:                     │
│    https://cloudinary.com/video.mp4            │
│ 6. Server deletes temp file                    │
│ 7. Server saves URL to database                │
│ 8. Next time user wants video:                 │
│    Just load from Cloudinary URL               │
└─────────────────────────────────────────────────┘

Why Cloudinary?
✅ Unlimited storage
✅ Fast delivery (CDN)
✅ Can transform images (resize, crop)
✅ Auto video streaming
✅ Reliable backup
❌ Costs money (but free tier available)
```

#### STEP 7: Implement Business Logic

**Example 1: Uploading a Video**

```
REQUEST: POST /api/videos
BODY: { title: "My Video", description: "...", videoFile, thumbnail }

WHAT SERVER DOES (Controller):
1. Verify user is authenticated (from JWT token)
2. Validate data:
   - Is title provided? (not empty)
   - Is video file present?
   - Is thumbnail present?
   If any missing → Return 400 error

3. Upload files to Cloudinary:
   - Upload videoFile → Get URL
   - Upload thumbnail → Get URL

4. Create video document:
   Video = {
     title: "My Video",
     description: "...",
     videoFile: "https://cloudinary.../video.mp4",
     thumbnail: "https://cloudinary.../thumb.jpg",
     owner: userId (from JWT),
     views: 0,
     createdAt: now
   }

5. Save to database
6. Return created video to user
```

**Example 2: Watching a Video**

```
REQUEST: GET /api/videos/:videoId

WHAT SERVER DOES:
1. Verify authentication
2. Find video by ID
3. Increment views by 1:
   video.views = video.views + 1
4. Add to user's watchHistory:
   user.watchHistory.push(videoId)
5. Save both changes
6. Return video data

Why track watch history?
✅ Recommend videos to user later
✅ Let user continue where they left off
✅ Show viewing statistics
```

**Example 3: Liking a Video**

```
REQUEST: POST /api/likes/toggle/v/:videoId

WHAT SERVER DOES:
1. Verify authentication
2. Check if like already exists:
   Like = { video: videoId, likedBy: userId }

3. If exists:
   Delete the like (UNLIKE)
   Return: { liked: false }

4. If doesn't exist:
   Create new like document
   Return: { liked: true }

This is TOGGLE pattern - switching on/off
```

---

### Real-World Scenario Deep Dive

#### Scenario: User Uploads Video, Comments, Gets Likes

```
USER JOHN UPLOADS VIDEO
┌────────────────────────────────────────────┐
│ 1. John selects:                           │
│    - Title: "JavaScript Tutorial"          │
│    - Description: "Learn JS basics"        │
│    - Video file: tutorial.mp4 (1GB)        │
│    - Thumbnail: thumb.jpg                 │
└────────────────────────────────────────────┘
                    ↓
SERVER RECEIVES REQUEST
┌────────────────────────────────────────────┐
│ POST /api/v1/videos                        │
│ Authorization: Bearer <john's_token>       │
│ Body: multipart/form-data                  │
└────────────────────────────────────────────┘
                    ↓
AUTHENTICATION CHECK
┌────────────────────────────────────────────┐
│ 1. Extract token from Authorization header │
│ 2. Verify signature with SECRET_KEY        │
│ 3. Extract userId from token → "john123"  │
│ 4. Find John in database                   │
│ 5. Attach to request: req.user = john      │
└────────────────────────────────────────────┘
                    ↓
MULTER PROCESSES FILE
┌────────────────────────────────────────────┐
│ 1. Save tutorial.mp4 to ./public/temp/     │
│    Filename: 1721580932455_tutorial.mp4    │
│ 2. Save thumb.jpg to ./public/temp/        │
│    Filename: 1721580932456_thumb.jpg       │
│ 3. Pass to controller                      │
└────────────────────────────────────────────┘
                    ↓
CONTROLLER PROCESSES
┌────────────────────────────────────────────┐
│ 1. Validate data                           │
│    ✓ Title present                         │
│    ✓ File paths present                    │
│                                            │
│ 2. Upload to Cloudinary                    │
│    - video → https://cloudinary.../v.mp4  │
│    - thumb → https://cloudinary.../t.jpg  │
│                                            │
│ 3. Create database document:               │
│    Video = {                               │
│      title: "JavaScript Tutorial",         │
│      description: "Learn JS basics",       │
│      videoFile: "https://cloud.../v.mp4", │
│      thumbnail: "https://cloud.../t.jpg", │
│      owner: ObjectId("john123"),           │
│      views: 0,                             │
│      isPublished: true                     │
│    }                                       │
│                                            │
│ 4. Delete temp files                       │
│    rm ./public/temp/1721580932455_*        │
│                                            │
│ 5. Return created video                    │
└────────────────────────────────────────────┘
                    ↓
DATABASE SAVES
┌────────────────────────────────────────────┐
│ MongoDB videos collection:                 │
│ {                                          │
│   _id: ObjectId("video001"),               │
│   title: "JavaScript Tutorial",            │
│   owner: ObjectId("john123"),              │
│   videoFile: "https://...",                │
│   thumbnail: "https://...",                │
│   views: 0,                                │
│   createdAt: 2024-07-21T10:00:00Z          │
│ }                                          │
└────────────────────────────────────────────┘
                    ↓
RESPONSE SENT TO JOHN
┌────────────────────────────────────────────┐
│ HTTP 201 Created                           │
│ {                                          │
│   statusCode: 201,                         │
│   data: {                                  │
│     _id: "video001",                       │
│     title: "JavaScript Tutorial",          │
│     videoFile: "https://...",              │
│     owner: { username: "john_doe", ... }   │
│   },                                       │
│   message: "Video uploaded successfully"   │
│ }                                          │
└────────────────────────────────────────────┘

═══════════════════════════════════════════════════════

JANE WATCHES THE VIDEO
┌────────────────────────────────────────────┐
│ GET /api/v1/videos/video001                │
│ Authorization: Bearer <jane's_token>       │
└────────────────────────────────────────────┘
                    ↓
SERVER PROCESSES
┌────────────────────────────────────────────┐
│ 1. Verify Jane is authenticated            │
│ 2. Find video with _id: "video001"         │
│ 3. Increment views:                        │
│    video.views = 0 + 1 = 1                 │
│ 4. Add to Jane's watchHistory:             │
│    jane.watchHistory.push("video001")      │
│ 5. Save changes to database                │
│ 6. Return video data                       │
└────────────────────────────────────────────┘
                    ↓
DATABASE UPDATES
┌────────────────────────────────────────────┐
│ Video: views → 0 to 1                      │
│ Jane's User: watchHistory → ["video001"]   │
└────────────────────────────────────────────┘
                    ↓
JANE SEES VIDEO
┌────────────────────────────────────────────┐
│ Display video with Cloudinary URL:         │
│ <video src="https://cloudinary.../v.mp4"/> │
│ Title: "JavaScript Tutorial"               │
│ Views: 1                                   │
│ Owner: John Doe                            │
└────────────────────────────────────────────┘

═══════════════════════════════════════════════════════

JANE COMMENTS
┌────────────────────────────────────────────┐
│ POST /api/v1/comments/video001             │
│ Authorization: Bearer <jane's_token>       │
│ Body: { content: "Great tutorial!" }       │
└────────────────────────────────────────────┘
                    ↓
SERVER PROCESSES
┌────────────────────────────────────────────┐
│ 1. Verify Jane authenticated               │
│ 2. Validate comment text exists            │
│ 3. Create comment document:                │
│    Comment = {                             │
│      content: "Great tutorial!",           │
│      video: ObjectId("video001"),          │
│      owner: ObjectId("jane123"),           │
│      createdAt: now                        │
│    }                                       │
│ 4. Save to database                        │
│ 5. Return comment                          │
└────────────────────────────────────────────┘
                    ↓
DATABASE SAVES COMMENT
┌────────────────────────────────────────────┐
│ MongoDB comments collection:               │
│ {                                          │
│   _id: ObjectId("comment001"),             │
│   content: "Great tutorial!",              │
│   video: ObjectId("video001"),             │
│   owner: ObjectId("jane123"),              │
│   createdAt: 2024-07-21T11:30:00Z          │
│ }                                          │
└────────────────────────────────────────────┘

═══════════════════════════════════════════════════════

JOHN LIKES THE COMMENT
┌────────────────────────────────────────────┐
│ POST /api/v1/likes/toggle/c/comment001     │
│ Authorization: Bearer <john's_token>       │
└────────────────────────────────────────────┘
                    ↓
SERVER CHECKS
┌────────────────────────────────────────────┐
│ 1. Verify John authenticated               │
│ 2. Search for existing like:               │
│    Like where:                             │
│      comment: "comment001"                 │
│      likedBy: "john123"                    │
│                                            │
│ 3. No like found → CREATE NEW              │
│    Like = {                                │
│      comment: ObjectId("comment001"),      │
│      likedBy: ObjectId("john123"),         │
│      createdAt: now                        │
│    }                                       │
└────────────────────────────────────────────┘
                    ↓
DATABASE SAVES LIKE
┌────────────────────────────────────────────┐
│ MongoDB likes collection:                  │
│ {                                          │
│   _id: ObjectId("like001"),                │
│   comment: ObjectId("comment001"),         │
│   likedBy: ObjectId("john123"),            │
│   createdAt: 2024-07-21T11:35:00Z          │
│ }                                          │
└────────────────────────────────────────────┘
```

---

### Building Decision Tree

**When building a backend, ask these questions in order:**

```
1. WHAT DATA DO I STORE?
   ↓
2. HOW DOES DATA RELATE?
   ↓
3. WHAT CAN USERS DO?
   ↓
4. HOW DO USERS AUTHENTICATE?
   ↓
5. HOW DO FILES GET UPLOADED?
   ↓
6. WHAT ERRORS CAN HAPPEN?
   ↓
7. HOW DO I TEST THIS?
```

---

### Common Backend Patterns to Reuse

#### Pattern 1: Create Something

```javascript
const createVideo = asyncHandler(async (req, res) => {
  // Step 1: Validate input
  const { title, description } = req.body;
  if (!title || !description) {
    throw new ApiError(400, "Title and description required");
  }

  // Step 2: Process files if needed
  const videoFile = await uploadOnCloudinary(req.file.path);

  // Step 3: Create database document
  const video = await Video.create({
    title,
    description,
    videoFile: videoFile.url,
    owner: req.user._id,
  });

  // Step 4: Return response
  return res
    .status(201)
    .json(new ApiResponse(201, video, "Video created successfully"));
});
```

**When to use**: Register user, create post, upload file, create playlist

#### Pattern 2: Get/Read Something

```javascript
const getVideo = asyncHandler(async (req, res) => {
  // Step 1: Find by ID
  const video = await Video.findById(req.params.videoId);

  // Step 2: Handle not found
  if (!video) {
    throw new ApiError(404, "Video not found");
  }

  // Step 3: Update related data
  video.views += 1;
  await video.save();

  // Step 4: Return response
  return res
    .status(200)
    .json(new ApiResponse(200, video, "Video fetched successfully"));
});
```

**When to use**: Get user profile, fetch video, list posts, get comments

#### Pattern 3: Update Something

```javascript
const updateVideo = asyncHandler(async (req, res) => {
  // Step 1: Find by ID
  const video = await Video.findById(req.params.videoId);

  // Step 2: Check ownership
  if (video.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Not authorized to update");
  }

  // Step 3: Update fields
  if (req.body.title) video.title = req.body.title;
  if (req.body.description) video.description = req.body.description;

  // Step 4: Save changes
  await video.save();

  // Step 5: Return response
  return res
    .status(200)
    .json(new ApiResponse(200, video, "Video updated successfully"));
});
```

**When to use**: Edit profile, update video, change password

#### Pattern 4: Delete Something

```javascript
const deleteVideo = asyncHandler(async (req, res) => {
  // Step 1: Find by ID
  const video = await Video.findById(req.params.videoId);

  // Step 2: Check ownership
  if (video.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Not authorized to delete");
  }

  // Step 3: Delete from storage if needed
  await deleteFromCloudinary(video.videoFile);

  // Step 4: Delete from database
  await Video.findByIdAndDelete(req.params.videoId);

  // Step 5: Return response
  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Video deleted successfully"));
});
```

**When to use**: Delete video, remove comment, delete account

#### Pattern 5: Toggle Something (Like/Follow)

```javascript
const toggleLike = asyncHandler(async (req, res) => {
  // Step 1: Find existing
  const existingLike = await Like.findOne({
    video: req.params.videoId,
    likedBy: req.user._id,
  });

  // Step 2: If exists, delete
  if (existingLike) {
    await Like.findByIdAndDelete(existingLike._id);
    return res.status(200).json(new ApiResponse(200, {}, "Unliked"));
  }

  // Step 3: If not exists, create
  const like = await Like.create({
    video: req.params.videoId,
    likedBy: req.user._id,
  });

  return res.status(201).json(new ApiResponse(201, like, "Liked"));
});
```

**When to use**: Like/unlike, follow/unfollow, subscribe/unsubscribe

---

### Checklist: Before Building

✅ **Planning Phase**

- [ ] Defined problem statement
- [ ] Listed all features
- [ ] Identified data entities
- [ ] Mapped relationships
- [ ] Wrote user stories

✅ **Design Phase**

- [ ] Created database schema
- [ ] Listed all endpoints
- [ ] Designed error handling
- [ ] Planned authentication flow
- [ ] Planned file storage

✅ **Development Phase**

- [ ] Set up project structure
- [ ] Implemented models
- [ ] Implemented routes
- [ ] Implemented controllers
- [ ] Added middleware
- [ ] Tested endpoints
- [ ] Handled errors

✅ **Testing Phase**

- [ ] Unit tests
- [ ] Integration tests
- [ ] API tests in Postman
- [ ] Error case testing
- [ ] Performance testing

✅ **Deployment Phase**

- [ ] Environment configuration
- [ ] Database setup
- [ ] File storage setup
- [ ] Security review
- [ ] Deploy to server

---

### Common Mistakes Beginners Make

❌ **Mistake 1**: Not hashing passwords

```javascript
// WRONG
user.password = inputPassword;
await user.save();

// RIGHT
user.password = bcrypt.hash(inputPassword, 10);
await user.save();
```

❌ **Mistake 2**: Trusting user input

```javascript
// WRONG
const user = await User.findById(req.body.userId);

// RIGHT
const user = await User.findById(req.user._id); // From JWT
```

❌ **Mistake 3**: Not checking ownership before updating

```javascript
// WRONG
const video = await Video.findByIdAndUpdate(id, data);

// RIGHT
const video = await Video.findById(id);
if (video.owner.toString() !== req.user._id.toString()) {
  throw new ApiError(403, "Not authorized");
}
await video.updateOne(data);
```

❌ **Mistake 4**: Returning sensitive data

```javascript
// WRONG
res.json(user); // Includes password & tokens!

// RIGHT
const safeUser = await User.findById(id).select("-password -refreshToken");
res.json(safeUser);
```

❌ **Mistake 5**: Not handling async errors

```javascript
// WRONG
const route = (req, res) => {
  // If error thrown, server crashes
  const user = await User.findById(id);
};

// RIGHT
const route = asyncHandler(async (req, res) => {
  // Errors auto-caught and formatted
  const user = await User.findById(id);
});
```

---

### Your Learning Path

```
Week 1: Fundamentals
├── Learn Node.js & Express basics
├── Understand HTTP methods (GET, POST, PATCH, DELETE)
├── Learn about JSON format
└── Setup development environment

Week 2: Database
├── Learn MongoDB basics
├── Learn Mongoose schemas
├── Practice CRUD operations
└── Understand relationships

Week 3: Authentication
├── Learn JWT tokens
├── Learn bcrypt hashing
├── Implement login/register
└── Test with Postman

Week 4: Features
├── Implement video upload
├── Build comments system
├── Implement likes
└── Create playlists

Week 5: Testing & Deployment
├── Test all endpoints in Postman
├── Test error cases
├── Deploy to production
└── Monitor and maintain
```

---

### Resources You'll Need

**Documentation**:

- Express.js: https://expressjs.com/
- MongoDB: https://docs.mongodb.com/
- Mongoose: https://mongoosejs.com/
- JWT: https://jwt.io/
- Bcrypt: https://github.com/kelektiv/node.bcrypt.js

**Tools**:

- Postman: https://www.postman.com/
- MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- Cloudinary: https://cloudinary.com/
- VS Code: https://code.visualstudio.com/

**Learning**:

- Node.js: FreeCodeCamp on YouTube
- MongoDB: MongoDB University courses
- REST APIs: Codecademy
- Backend patterns: System Design Primer

---

**🎓 You now have the knowledge to build ANY backend system!**

The YouTube Clone is just ONE example. The patterns you learned apply to:

- E-commerce sites
- Social media platforms
- Streaming services
- Project management tools
- Chat applications
- Any data-driven system

**Remember**: Start small, master the fundamentals, then scale up!

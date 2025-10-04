# 🎵 Exibeat - Candidate Test Case

Welcome! This is a simplified version of the Exibeat platform designed for your technical assessment. You'll be working on implementing messaging functionality and connecting the frontend to backend APIs.

## 📖 Overview

This test case includes:

- ✅ A working frontend with profile and messaging pages
- ✅ Mock data for users and conversations
- ⚠️ Empty API endpoints that need implementation
- 🎯 Your task: Implement the backend APIs to make the messaging system fully functional

## 🛠 Tech Stack

| Area       | Technologies                                  |
| ---------- | --------------------------------------------- |
| Frontend   | Next.js 15, TypeScript, Tailwind CSS, Zustand |
| Backend    | Next.js API Routes (to be implemented by you) |
| Database   | MongoDB with Mongoose (models provided)       |
| Validation | Zod schemas                                   |

## 📚 Prerequisites

Before you begin, ensure you have:

1. **Node.js**: Version `>=20.x` (use `nvm use 20`)
2. **pnpm**: Package manager (install with `npm install -g pnpm`)
3. **MongoDB**: Local instance or MongoDB Atlas connection
4. **Environment Variables**: Create a `.env` file (see below)

## ⚙️ Installation & Setup

### 1. Clone and Install

```bash
# Install dependencies
pnpm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/exibeat-test
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/exibeat-test

# NextAuth (for future sessions, currently not used)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# App Configuration
NODE_ENV=development
```

### 3. Start the Development Server

```bash
# Start the app
pnpm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

## 🎯 Your Task

### Current State

- ✅ Frontend is fully functional with mock data
- ✅ Profile page displays user information
- ✅ Messages page shows conversations and message UI
- ⚠️ All API endpoints return empty responses or mock data

### What You Need to Implement

Navigate to the API routes in `src/app/api/` and implement the following endpoints:

#### 1. **Messages API** (`src/app/api/messages/`)

- `GET /api/messages/conversations/[userId]` - Get all messages in a conversation
- `POST /api/messages` - Send a new message
- `PATCH /api/messages/[id]` - Mark a message as read
- `DELETE /api/messages/[id]` - Delete a message

#### 2. **Users API** (`src/app/api/users/`)

- `GET /api/users/[userId]` - Get user profile
- `PATCH /api/users/[userId]` - Update user profile
- `GET /api/users/genres` - Get available music genres

#### 3. **Follow System** (Optional - Bonus)

- `POST /api/users/[userId]/follow` - Follow/unfollow a user
- `GET /api/users/[userId]/follow/status` - Get follow status
- `GET /api/users/[userId]/follow/count-quota` - Get follow counts

Each endpoint has a `TODO` comment indicating what needs to be implemented.

## 📂 Project Structure

```
src/
├── app/
│   ├── api/                    # API routes (YOUR WORK HERE)
│   │   ├── messages/          # Message endpoints
│   │   └── users/             # User endpoints
│   ├── messages/              # Messages page
│   └── profile/               # Profile page
├── components/                # Reusable UI components
├── lib/
│   ├── db/                    # Database connection and models
│   └── mockData.ts           # Mock data for frontend
├── queries/                   # Frontend API service layer
└── store/                     # Zustand state management
```

## 🔧 Key Files to Work With

### API Implementation

- `src/app/api/messages/route.ts` - Message creation
- `src/app/api/messages/conversations/[userId]/route.ts` - Conversation messages
- `src/app/api/users/[userId]/route.ts` - User profile

### Database Models (Reference)

- `src/lib/db/models/User.ts` - User schema
- `src/lib/db/models/Message.ts` - Message schema

### Frontend Services (To understand API contracts)

- `src/queries/messages.ts` - Message service methods
- `src/queries/user.ts` - User service methods

## 💡 Tips & Guidelines

### Database Connection

```typescript
import dbConnect from "@/lib/db/mongoose";

export async function GET() {
  await dbConnect(); // Always connect before DB operations
  // Your implementation here
}
```

### Response Format

```typescript
import { NextResponse } from "next/server";

// Success
return NextResponse.json({ data: result }, { status: 200 });

// Error
return NextResponse.json({ error: "Error message" }, { status: 400 });
```

### Validation with Zod

```typescript
import { z } from "zod";

const schema = z.object({
  text: z.string().min(1),
  receiverId: z.string(),
});

const body = await request.json();
const validated = schema.parse(body); // Throws if invalid
```

### Working with Mock Data

Currently, the frontend uses mock data from `src/lib/mockData.ts`. Once you implement the APIs:

1. Update `src/queries/messages.ts` to call real endpoints
2. Update `src/queries/user.ts` to call real endpoints
3. Remove mock data references from frontend components

## 🧪 Testing Your Implementation

### Manual Testing

1. Open [http://localhost:3000](http://localhost:3000)
2. Navigate to Messages page
3. Try sending a message
4. Check if it appears in the conversation
5. Verify the message is stored in MongoDB

### API Testing

Use the browser console, Postman, or curl:

      ```bash

# Get conversation messages

curl http://localhost:3000/api/messages/conversations/user2

# Send a message

curl -X POST http://localhost:3000/api/messages \
 -H "Content-Type: application/json" \
 -d '{"receiverId":"user2","text":"Hello!"}'

```

## 📋 Evaluation Criteria

We'll be looking at:
1. ✅ **Functionality**: Do the APIs work as expected?
2. 🏗 **Code Quality**: Clean, readable, well-structured code
3. 🔒 **Error Handling**: Proper validation and error responses
4. 💾 **Database Operations**: Efficient queries and data management
5. 📝 **API Design**: RESTful conventions and response formats
6. 🎨 **Bonus Points**:
   - TypeScript types usage
   - Input validation with Zod
   - Query optimization
   - Additional features (follow system, etc.)

## ❓ Questions?

If you encounter any issues or have questions:
1. Check the existing code for patterns and examples
2. Review the mock data structure in `src/lib/mockData.ts`
3. Look at database models in `src/lib/db/models/`
4. Reach out to your contact person

## 🚀 Submission

Once complete:
1. Test all functionality thoroughly
2. Ensure the app runs without errors
3. Commit your changes with clear messages
4. Create a pull request to the main branch

Good luck! We're excited to see your implementation! 🎉
```

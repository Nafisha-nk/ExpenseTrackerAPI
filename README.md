# Expense Tracker API

A RESTful API for tracking personal expenses with user authentication, built with Node.js, Express, MongoDB, and JWT authentication.

## Features

- ✅ User authentication (Sign up, Login, JWT tokens)
- ✅ Complete CRUD operations for expenses
- ✅ User-specific expense isolation
- ✅ Multiple time-based filters
- ✅ Custom date range filtering
- ✅ Category-based filtering
- ✅ Expense summary by category
- ✅ Input validation and error handling
- ✅ Secure password hashing with bcrypt
- ✅ RESTful API design

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT)
- **Security**: Helmet, CORS, bcryptjs
- **Validation**: Express-validator

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (Local or Atlas)
- npm or yarn package manager

## Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd expense-tracker-api
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
Create a `.env` file in the root directory:
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/expense-tracker
JWT_SECRET=your_super_secret_jwt_key_here_make_it_very_long_and_random
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

4. **Set up MongoDB:**
   - **Local MongoDB**: Install MongoDB and start the service
   - **MongoDB Atlas**: Create a free cluster and update the connection string
   - **Docker**: `docker run -d -p 27017:27017 --name mongodb mongo:latest`

5. **Start the server:**
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/profile` | Get user profile | Yes |

### Expense Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/expenses` | Create new expense | Yes |
| GET | `/api/expenses` | Get all expenses (with filters) | Yes |
| GET | `/api/expenses/summary` | Get expense summary by category | Yes |
| GET | `/api/expenses/:id` | Get single expense | Yes |
| PUT | `/api/expenses/:id` | Update expense | Yes |
| DELETE | `/api/expenses/:id` | Delete expense | Yes |

## Request/Response Examples

### 1. Sign Up
**Request:**
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "64f1a2b3c4d5e6f7890a1b2c",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### 2. Login
**Request:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "64f1a2b3c4d5e6f7890a1b2c",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### 3. Create Expense
**Request:**
```bash
curl -X POST http://localhost:3000/api/expenses \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Grocery shopping",
    "amount": 150.50,
    "category": "Groceries"
  }'
```

**Response:**
```json
{
  "success": true,
  "expense": {
    "_id": "64f1a2b3c4d5e6f7890a1b2d",
    "user": "64f1a2b3c4d5e6f7890a1b2c",
    "description": "Grocery shopping",
    "amount": 150.5,
    "category": "Groceries",
    "date": "2024-01-15T10:30:00.000Z",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### 4. Get Expenses with Filters
**Request:**
```bash
# Get expenses from past month
curl -X GET "http://localhost:3000/api/expenses?filter=month" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Get groceries from last week
curl -X GET "http://localhost:3000/api/expenses?filter=week&category=Groceries" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Get expenses in custom date range
curl -X GET "http://localhost:3000/api/expenses?startDate=2024-01-01&endDate=2024-01-31" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Filter Parameters

### Time Filters:
- `filter=week` - Expenses from past 7 days
- `filter=month` - Expenses from past 30 days
- `filter=3months` - Expenses from past 90 days

### Custom Date Range:
- `startDate=YYYY-MM-DD&endDate=YYYY-MM-DD`

### Category Filter:
- `category=Groceries` (or any valid category from the list below)

## Expense Categories
- Groceries
- Leisure
- Electronics
- Utilities
- Clothing
- Health
- Others

## Data Models

### User Model
```javascript
{
  name: String,        // User's full name
  email: String,       // Unique email address
  password: String,    // Hashed password
  createdAt: Date      // Account creation date
}
```

### Expense Model
```javascript
{
  user: ObjectId,      // Reference to User
  description: String, // Expense description
  amount: Number,      // Expense amount
  category: String,    // Expense category
  date: Date,          // Expense date
  createdAt: Date      // Record creation date
}
```

## Project Structure
```
expense-tracker-api/
├── src/
│   ├── controllers/     # Route controllers
│   │   ├── authController.js
│   │   └── expenseController.js
│   ├── middleware/      # Custom middleware
│   │   ├── auth.js
│   │   └── validation.js
│   ├── models/          # Database models
│   │   ├── User.js
│   │   └── Expense.js
│   ├── routes/          # API routes
│   │   ├── authRoutes.js
│   │   └── expenseRoutes.js
│   └── utils/           # Utility functions
│       └── jwt.js
├── server.js            # Application entry point
├── .env                 # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (Validation errors)
- `401` - Unauthorized (Invalid/Missing token)
- `404` - Not Found (Resource not found)
- `500` - Internal Server Error

Error responses follow this format:
```json
{
  "error": "Error message description"
}
```

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Helmet.js for security headers
- CORS enabled
- Input validation and sanitization
- Environment variables for sensitive data

## Development

1. **Install dependencies:**
```bash
npm install
```

2. **Set up development environment:**
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. **Run in development mode:**
```bash
npm run dev
```

4. **Run tests:**
```bash
# Add test scripts as needed
```

## Production Deployment

1. **Update environment variables for production:**
```env
NODE_ENV=production
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=strong_random_secret_key
```

2. **Install production dependencies:**
```bash
npm install --production
```

3. **Start the server:**
```bash
npm start
```

4. **Consider using:**
   - PM2 for process management
   - Nginx as reverse proxy
   - SSL/TLS encryption
   - Rate limiting

## Testing the API

Use tools like:
- **Postman** or **Insomnia** for API testing
- **curl** command line tool
- **Thunder Client** (VS Code extension)

### Quick Test Commands:
```bash
# Check if API is running
curl http://localhost:3000/health

# Create a test user
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123"}'

# Get your JWT token and use it in subsequent requests
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues, questions, or suggestions:
1. Check the [Issues](../../issues) page
2. Create a new issue with detailed description

## Acknowledgments

- Built with Node.js and Express
- MongoDB for data storage
- JWT for authentication
- All contributors and users

https://roadmap.sh/projects/expense-tracker-api

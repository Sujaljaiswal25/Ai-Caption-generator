# AI Caption Generator - Full Stack Application

## Backend Overview

A Node.js backend service that generates captions for images using AI. This service provides user authentication and post management with AI-powered caption generation.

## Features

- User registration and authentication
- JWT-based authentication
- Image upload and storage
- AI-powered caption generation
- Protected routes for authenticated users

## Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose ODM)
- JWT (JSON Web Tokens)
- Multer (File uploads)
- Bcrypt (Password hashing)
- Cloudinary (Image storage)

## API Endpoints

### Authentication

#### Register a new user
```http
POST https://ai-caption-generator-qu93.onrender.com/api/auth/register
```

**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Success Response (201):**
```json
{
  "message": "user registered successfully",
  "user": {
    "username": "string",
    "_id": "string",
    "createdAt": "date",
    "updatedAt": "date"
  }
}
```

**Error Responses:**
- 400: User already exists
  ```json
  {
    "message": "user already exists"
  }
  ```

#### Login
```http
POST https://ai-caption-generator-qu93.onrender.com/api/auth/login
```

**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Success Response (200):**
```json
{
  "message": "User logged in successfully",
  "user": {
    "username": "string",
    "id": "string"
  }
}
```

**Error Responses:**
- 400: User not found or invalid password
  ```json
  {
    "message": "user not exist please register"
  }
  
  // or
  
  {
    "message": "Invalid password"
  }
  ```

### Posts

#### Create a new post (Protected Route)
```http
POST https://ai-caption-generator-qu93.onrender.com/api/posts
```

**Headers:**
```
Cookie: token=<JWT_TOKEN>
Content-Type: multipart/form-data
```

**Request Body (form-data):**
- `image`: Image file (required)

**Success Response (201):**
```json
{
  "message": "Post created successfully",
  "post": {
    "caption": "string (AI-generated caption)",
    "image": "string (URL to the uploaded image)",
    "user": "string (user ID)",
    "_id": "string",
    "createdAt": "date",
    "updatedAt": "date"
  }
}
```

**Error Responses:**
- 401: Unauthorized (missing or invalid token)
  ```json
  {
    "message": "user not login, please login"
  }
  
  // or
  
  {
    "message": "Invalid token, please login again"
  }
  ```

## Authentication Flow

1. User registers with username and password
2. Server hashes the password and creates a user in the database
3. Server generates a JWT token and sets it as an HTTP-only cookie
4. For subsequent requests, the client must include the token in the `Cookie` header
5. Protected routes verify the token before processing the request

## Error Handling

All error responses follow the same structure:
```json
{
  "message": "Error description"
}
```

### Common HTTP Status Codes
- 200: OK - Request successful
- 201: Created - Resource created successfully
- 400: Bad Request - Invalid request data
- 401: Unauthorized - Authentication required or failed
- 500: Internal Server Error - Something went wrong on the server

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
OPENAI_API_KEY=your_openai_api_key
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables (see above)
4. Start the development server:
   ```bash
   npm start
   ```

## Dependencies

- express: Web framework
- mongoose: MongoDB ODM
- jsonwebtoken: For JWT authentication
- bcryptjs: Password hashing
- multer: File upload handling
- cloudinary: Image storage
- openai: AI caption generation
- dotenv: Environment variable management
- cookie-parser: Cookie handling

## Project Structure

```
src/
  ├── controllers/       # Request handlers
  │   ├── auth.controllers.js
  │   └── posts.controllers.js
  ├── models/           # Database models
  │   ├── user.models.js
  │   └── post.models.js
  ├── routes/          # Route definitions
  │   ├── auth.routes.js
  │   └── posts.routes.js
  ├── middlewares/     # Custom middlewares
  │   └── auth.middleware.js
  ├── service/         # Business logic
  │   ├── ai.service.js
  │   └── store.service.js
  ├── db/              # Database connection
  │   └── db.js
  └── app.js           # Express app configuration
```

## Security Considerations

- Passwords are hashed using bcrypt before storage
- JWT tokens are used for authentication
- File uploads are validated
- Environment variables are used for sensitive data
- CORS is properly configured

## Rate Limiting

Consider implementing rate limiting to prevent abuse of the API endpoints.

## Testing

To be implemented: Unit and integration tests for all endpoints and services.

## Deployment

1. Set up a MongoDB database (e.g., MongoDB Atlas)
2. Configure environment variables in production
3. Use PM2 or similar process manager for Node.js applications
4. Set up proper logging and monitoring

## Contributing

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Submit a pull request

## Frontend Implementation Guide

### Tech Stack Recommendation
- **Framework**: React.js (with Create React App or Vite)
- **State Management**: React Context API or Redux Toolkit
- **UI Library**: Material-UI (MUI) or Chakra UI
- **HTTP Client**: Axios
- **Form Handling**: React Hook Form
- **Routing**: React Router DOM
- **Styling**: CSS Modules or Styled Components

### Project Structure
```
frontend/
├── public/
├── src/
│   ├── assets/           # Static assets (images, icons)
│   ├── components/       # Reusable UI components
│   │   ├── common/       # Common components (Button, Input, etc.)
│   │   ├── layout/       # Layout components (Header, Footer, etc.)
│   │   └── ui/           # UI components (Modal, Toast, etc.)
│   ├── context/          # React Context providers
│   ├── hooks/            # Custom React hooks
│   ├── pages/            # Page components
│   │   ├── Auth/         # Authentication pages
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── Dashboard/    # Main app pages
│   │   │   ├── Feed.jsx
│   │   │   └── CreatePost.jsx
│   │   └── Profile/      # User profile pages
│   ├── services/         # API service layer
│   │   ├── api.js        # Axios instance and interceptors
│   │   ├── auth.js       # Auth-related API calls
│   │   └── posts.js      # Post-related API calls
│   ├── utils/            # Utility functions
│   ├── App.jsx           # Main App component
│   └── index.jsx         # Entry point
└── package.json
```

### API Integration

#### 1. Authentication Setup

```javascript
// src/services/api.js
import axios from 'axios';
import { getCookie } from '../utils/cookies';

const api = axios.create({
  baseURL: 'https://ai-caption-generator-qu93.onrender.com/api',
  withCredentials: true, // Important for sending cookies
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = getCookie('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

#### 2. Auth Service

```javascript
// src/services/auth.js
import api from './api';

export const register = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const logout = async () => {
  // Clear token from cookies
  document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
};
```

### Key Components

#### 1. Protected Route

```jsx
// src/components/common/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>; // Or a loading spinner
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
```

#### 2. File Upload Component

```jsx
// src/components/CreatePost/ImageUpload.jsx
import { useState } from 'react';
import { usePost } from '../../context/PostContext';

const ImageUpload = () => {
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { createPost } = usePost();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('image', e.target.image.files[0]);
    
    try {
      setIsLoading(true);
      await createPost(formData);
      // Handle success
    } catch (error) {
      // Handle error
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="file"
        name="image"
        accept="image/*"
        onChange={handleFileChange}
        disabled={isLoading}
      />
      {preview && (
        <div>
          <img src={preview} alt="Preview" style={{ maxWidth: '100%', maxHeight: '300px' }} />
        </div>
      )}
      <button type="submit" disabled={isLoading || !preview}>
        {isLoading ? 'Generating Caption...' : 'Create Post'}
      </button>
    </form>
  );
};

export default ImageUpload;
```

### Context Setup

#### Auth Context

```jsx
// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as loginService, logout as logoutService } from '../services/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Check if user is logged in on initial load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Implement token verification if needed
        const token = document.cookie
          .split('; ')
          .find(row => row.startsWith('token='))
          ?.split('=')[1];
        
        if (token) {
          // Optionally verify token with backend
          // const { data } = await verifyToken();
          // setUser(data.user);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (credentials) => {
    const data = await loginService(credentials);
    setUser(data.user);
    navigate('/dashboard');
  };

  const logout = () => {
    logoutService();
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: !!user,
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
```

### Environment Variables

Create a `.env` file in the frontend root:

```
REACT_APP_API_URL=https://ai-caption-generator-qu93.onrender.com/api
# Add other environment variables as needed
```

### Setup Instructions

1. Create a new React application:
   ```bash
   npx create-react-app frontend --template typescript
   # or with Vite
   # npm create vite@latest frontend -- --template react-ts
   ```

2. Install required dependencies:
   ```bash
   cd frontend
   npm install @mui/material @emotion/react @emotion/styled @mui/icons-material axios react-router-dom react-hook-form
   # or with yarn
   # yarn add @mui/material @emotion/react @emotion/styled @mui/icons-material axios react-router-dom react-hook-form
   ```

3. Start the development server:
   ```bash
   npm start
   # or
   # yarn start
   ```

## Deployment

### Frontend Deployment
1. Build the application:
   ```bash
   npm run build
   ```
2. Deploy the `build` folder to your preferred hosting service (Vercel, Netlify, etc.)

### Backend Deployment
1. Set up a MongoDB database (e.g., MongoDB Atlas)
2. Configure environment variables in production
3. Use PM2 or similar process manager for Node.js applications
4. Set up proper logging and monitoring

## Testing the Application

### Manual Testing
1. Register a new user
2. Log in with the registered credentials
3. Upload an image to generate a caption
4. Verify the caption is generated and displayed correctly
5. Test error scenarios (invalid login, invalid image upload, etc.)

### Automated Testing (To be implemented)
- Unit tests for components and hooks
- Integration tests for API calls
- End-to-end tests for critical user flows

## Contributing

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Write tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

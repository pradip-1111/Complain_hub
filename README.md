# ComplaintHub | Enterprise Complaint Management

A state-of-the-art, full-stack Next.js 15 application designed for high-performance issue tracking and resolution.

##  Key Upgrades (v2)
- **JWT-Based Authentication**: Secure login and registration with hashed passwords and role-based access (User/Admin).
- **Resend Integration**: High-fidelity email notifications using the Resend API with modern HTML templates.
- **Premium UI Overhaul**: Futuristic "Resolution Console" using glassmorphism, advanced typography (Outfit & Plus Jakarta Sans), and ultra-smooth micro-interactions.
- **Detailed Resolution Workflow**: Admins can now view full complaint details in a dedicated modal and update status with immediate feedback.

## Built With
- **Engine**: Next.js 15 (App Router)
- **Security**: JWT (jose), Bcrypt.js
- **Database**: MongoDB Atlas (Mongoose)
- **Communications**: Resend API
- **Aesthetics**: Premium Vanilla CSS (Zero dependencies)
- **Icons**: Lucide React

##  Setup Instructions

### 1. Environment Configuration
Create a `.env.local` file with the following keys:

```env
# MongoDB
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/complaints-db

# Security
JWT_SECRET=your_random_secure_string

# Email (Resend)
RESEND_API_KEY=re_your_api_key
ADMIN_EMAIL=admin@example.com
```

### 2. Implementation
```bash
npm install
npm run dev
```

##  Auth Roles
1. **User**: Can register/login and dispatch complaints. Access to `/submit`.
2. **Admin**: Can manage, filter, and resolve complaints. Access to `/admin`.

##  Resend Setup
1. Sign up at [Resend.com](https://resend.com).
2. Grab your API key from the dashboard.
3. Add it to `.env.local` as `RESEND_API_KEY`.
4. (Optional) Set up a custom domain to remove the `onboarding@resend.dev` sender tag.

## Resolution Statistics
![Modern Dashboard](file:///d:/prime/public/screenshot-modern-admin.png)
![Submission Portal](file:///d:/prime/public/screenshot-modern-submit.png)

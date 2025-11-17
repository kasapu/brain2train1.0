# Enterprise Consulting Platform

A comprehensive, enterprise-grade consulting platform for business assessments, analytics, and insights. Built with modern technologies to deliver professional consulting services similar to Big 4 consulting firms.

## 🚀 Features

### Core Capabilities

- **Multi-tenancy Support**: Manage multiple client organizations with complete data isolation
- **Role-Based Access Control (RBAC)**: Super Admin, Admin, Consultant, Client Admin, and Client User roles
- **Assessment Framework**: Comprehensive assessment engine with multiple assessment types
- **Advanced Analytics**: Real-time dashboards, trends analysis, and benchmarking
- **Report Generation**: Automated report generation with PDF export capabilities
- **Project Management**: Full project lifecycle management from initiation to completion

### Assessment Types

1. **Financial Health Assessment** - Comprehensive financial performance evaluation
2. **Operational Efficiency** - Process optimization and operational excellence
3. **Technology Maturity Model** - IT infrastructure and digital capabilities
4. **HR & Organizational** - Workforce and organizational structure analysis
5. **Risk & Compliance** - Risk assessment and regulatory compliance
6. **Strategy & Market Position** - Strategic planning and market analysis

### Key Features

- ✅ JWT-based authentication with refresh tokens
- ✅ Dynamic questionnaire engine with multiple question types
- ✅ Automated scoring and maturity level assessment
- ✅ AI-powered insights and recommendations
- ✅ Interactive dashboards with real-time analytics
- ✅ Benchmark comparison against industry standards
- ✅ Comprehensive audit trails
- ✅ Document management and file uploads
- ✅ Email notifications and alerts
- ✅ RESTful API with Swagger documentation
- ✅ Docker containerization for easy deployment

## 🏗️ Technology Stack

### Backend
- **Framework**: NestJS (Node.js)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Cache**: Redis
- **Authentication**: JWT with Passport
- **Documentation**: Swagger/OpenAPI

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **UI Library**: Material-UI (MUI)
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Charts**: Recharts
- **Forms**: React Hook Form
- **Routing**: React Router v6

### DevOps
- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL 15
- **Cache**: Redis 7
- **Reverse Proxy**: Nginx

## 📦 Installation

### Prerequisites

- Node.js 20+
- PostgreSQL 15+
- Redis 7+
- Docker & Docker Compose (optional)

### Option 1: Docker Deployment (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd brain2train1.0
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example backend/.env
   ```

3. **Start the application**
   ```bash
   docker-compose up -d
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000
   - API Documentation: http://localhost:3000/api/docs

### Option 2: Manual Installation

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp ../.env.example .env
   # Edit .env with your database credentials
   ```

4. **Run database migrations** (auto-sync is enabled in development)
   ```bash
   npm run start:dev
   ```

5. **Seed the database with demo data**
   ```bash
   npm run seed
   ```

6. **Start the backend server**
   ```bash
   npm run start:dev
   ```

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

## 🔐 Default Credentials

After running the seed script, you can log in with these credentials:

- **Super Admin**: admin@consulting.com / password123
- **Consultant**: consultant@consulting.com / password123
- **Client**: client@acme.com / password123

**⚠️ IMPORTANT**: Change these credentials in production!

## 📖 API Documentation

Once the backend is running, access the interactive API documentation at:
- **Swagger UI**: http://localhost:3000/api/docs

## 🎯 Usage Guide

### For Consultants

1. **Create Organization**: Add client organizations to the platform
2. **Create Project**: Set up a new consulting engagement
3. **Select Assessment Template**: Choose from pre-built assessment templates
4. **Assign Assessment**: Assign assessments to client stakeholders
5. **Monitor Progress**: Track assessment completion in real-time
6. **Generate Reports**: Create comprehensive reports with insights

### For Clients

1. **Complete Assessments**: Fill out assigned assessments
2. **View Dashboard**: Monitor project progress and scores
3. **Access Reports**: Review generated reports and recommendations
4. **Track Improvements**: Monitor progress over time

## 🏢 Project Structure

```
brain2train1.0/
├── backend/                    # NestJS Backend
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/          # Authentication module
│   │   │   ├── users/         # User management
│   │   │   ├── organizations/ # Organization management
│   │   │   ├── projects/      # Project management
│   │   │   ├── assessments/   # Assessment engine
│   │   │   ├── reports/       # Report generation
│   │   │   ├── dashboard/     # Dashboard APIs
│   │   │   └── analytics/     # Analytics engine
│   │   ├── common/            # Shared utilities
│   │   ├── database/          # Database seeds
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── Dockerfile
│   └── package.json
├── frontend/                   # React Frontend
│   ├── src/
│   │   ├── api/               # API client
│   │   ├── components/        # Reusable components
│   │   ├── pages/             # Page components
│   │   ├── store/             # State management
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml         # Docker orchestration
├── .env.example              # Environment variables template
└── README.md                 # This file
```

## 🔧 Configuration

### Environment Variables

Key environment variables to configure:

```env
# Database
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=consulting_admin
DATABASE_PASSWORD=consulting_secure_pass_2024
DATABASE_NAME=consulting_platform

# JWT
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRATION=24h

# Application
NODE_ENV=development
PORT=3000
FRONTEND_URL=http://localhost:5173
```

## 📊 Database Schema

The platform uses a comprehensive relational database schema:

- **Users**: User accounts with role-based permissions
- **Organizations**: Client companies
- **Projects**: Consulting engagements
- **AssessmentTemplates**: Reusable assessment frameworks
- **Assessments**: Assessment instances
- **Questions**: Template questions
- **Responses**: User responses to questions
- **Reports**: Generated reports with insights

## 🚀 Deployment

### Production Build

#### Backend
```bash
cd backend
npm run build
npm run start:prod
```

#### Frontend
```bash
cd frontend
npm run build
# Serve the dist/ folder with a web server
```

### Docker Production Deployment

```bash
docker-compose -f docker-compose.yml up -d --build
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm run test
npm run test:e2e
npm run test:cov
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## 📈 Roadmap

- [ ] Advanced AI-powered insights using LLMs
- [ ] Real-time collaboration features
- [ ] Mobile applications (iOS & Android)
- [ ] Advanced data visualization
- [ ] Integration with third-party tools (Salesforce, Tableau, etc.)
- [ ] Multi-language support
- [ ] Advanced security features (2FA, SSO)
- [ ] White-label capabilities

## 🤝 Contributing

This is a proprietary platform. For internal development guidelines, please contact the development team.

## 📄 License

PROPRIETARY - All rights reserved

## 🆘 Support

For technical support or questions:
- Email: support@consulting-platform.com
- Documentation: [Internal Wiki]

## 🎓 Training Materials

Comprehensive training materials and video tutorials are available for:
- Platform administrators
- Consultants
- Client users

Contact your administrator for access to training resources.

---

**Built with ❤️ by Brain2Train**

*Empowering consultants to deliver world-class business insights*

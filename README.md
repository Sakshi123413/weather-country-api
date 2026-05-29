# Weather & Country Explorer

A full-stack monorepo application built with Next.js and Spring Boot, deployed on AWS Cloud.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Java](https://img.shields.io/badge/Java-17-orange.svg)
![Node](https://img.shields.io/badge/Node-20-green.svg)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-brightgreen.svg)
![Next.js](https://img.shields.io/badge/Next.js-16-black.svg)

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Development](#development)
- [Docker Deployment](#docker-deployment)
- [AWS Cloud Deployment](#aws-cloud-deployment)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Logging & Observability](#logging--observability)
- [Monitoring](#monitoring)
- [Testing](#testing)
- [CI/CD Pipeline](#cicd-pipeline)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

Weather & Country Explorer is a comprehensive web application that provides:

- **Real-time Weather Information**: Get current weather data for any city worldwide
- **Country Details**: Access comprehensive country information including population, languages, currencies, and more
- **Modern UI**: Beautiful glassmorphism design with responsive layout
- **Production-Ready**: Complete with logging, monitoring, observability, and AWS deployment

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      AWS Cloud                               │
│  ┌──────────────────────┐    ┌──────────────────────────┐  │
│  │   CloudFront CDN     │    │   Application Load       │  │
│  │   (Frontend S3)      │    │   Balancer               │  │
│  └──────────────────────┘    └──────────────────────────┘  │
│                                      │                       │
│                                      ▼                       │
│                            ┌──────────────────────┐         │
│                            │  ECS Fargate          │         │
│                            │  (Spring Boot API)    │         │
│                            └──────────────────────┘         │
│                                      │                       │
│                    ┌─────────────────┼─────────────────┐    │
│                    ▼                 ▼                 ▼    │
│            ┌───────────┐    ┌──────────┐    ┌──────────┐  │
│            │CloudWatch │    │ X-Ray    │    │ Parameter│  │
│            │Logs       │    │Tracing   │    │ Store    │  │
│            └───────────┘    └──────────┘    └──────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## 💻 Technology Stack

### Backend
- **Java 17** - LTS version
- **Spring Boot 3.2** - Web framework
- **Spring WebFlux** - Reactive WebClient for external APIs
- **Spring Boot Actuator** - Health checks and metrics
- **Micrometer** - Metrics collection (Prometheus)
- **SpringDoc OpenAPI** - API documentation (Swagger)
- **Logback** - Structured logging

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first CSS
- **Axios** - HTTP client
- **Framer Motion** - Animations
- **Lucide React** - Icons

### Infrastructure
- **Docker** - Containerization
- **Docker Compose** - Local orchestration
- **AWS ECS Fargate** - Serverless containers
- **AWS S3 + CloudFront** - Static asset hosting
- **AWS CloudWatch** - Logs and metrics
- **Terraform** - Infrastructure as Code (IaC)
- **GitHub Actions** - CI/CD

## 📁 Project Structure

```
monorepo-nx/
├── apps/
│   ├── backend-api/              # Spring Boot application
│   │   ├── src/main/java/        # Java source code
│   │   ├── src/main/resources/   # Configuration files
│   │   ├── Dockerfile            # Container definition
│   │   ├── build.gradle          # Gradle build config
│   │   └── .env.example          # Environment template
│   │
│   └── frontend-web/             # Next.js application
│       ├── app/                  # App Router pages
│       ├── components/           # React components
│       ├── lib/                  # Utilities (API, logger, etc.)
│       ├── hooks/                # Custom React hooks
│       ├── Dockerfile            # Container definition
│       └── .env.example          # Environment template
│
├── docker-compose.yml            # Local development
├── docker-compose.prod.yml       # Production configuration
├── infrastructure/               # Terraform AWS configs
├── .github/workflows/            # CI/CD pipelines
└── README.md                     # This file
```

## 📦 Prerequisites

- **Java 17+** - [Download](https://adoptium.net/)
- **Node.js 20+** - [Download](https://nodejs.org/)
- **Docker** - [Download](https://www.docker.com/)
- **Docker Compose** - Included with Docker Desktop
- **AWS CLI** (for deployment) - [Download](https://aws.amazon.com/cli/)
- **Terraform** (for AWS infrastructure) - [Download](https://www.terraform.io/)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd monorepo-nx
```

### 2. Backend Setup

```bash
cd apps/backend-api

# Copy environment template
cp .env.example .env

# Build the application
./gradlew clean build -x test

# Run the application
./gradlew bootRun
```

Backend will start at: http://localhost:8080

### 3. Frontend Setup

```bash
cd apps/frontend-web

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Run development server
npm run dev
```

Frontend will start at: http://localhost:3000

### 4. Access the Application

- **Frontend UI**: http://localhost:3000
- **Backend API**: http://localhost:8080/api
- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **Actuator Health**: http://localhost:8080/actuator/health

## 🛠️ Development

### Nx Monorepo Commands

```bash
# Install Nx globally (optional)
npm install -g nx

# Backend commands
nx serve backend-api        # Start dev server
nx build backend-api        # Build application
nx test backend-api         # Run tests

# Frontend commands
nx dev frontend-web         # Start dev server
nx build frontend-web       # Build for production
nx start frontend-web       # Start production server
```

### Gradle Commands (Backend)

```bash
cd apps/backend-api

./gradlew bootRun           # Run application
./gradlew clean build       # Clean and build
./gradlew test              # Run tests
./gradlew bootJar           # Build executable JAR
```

### NPM Commands (Frontend)

```bash
cd apps/frontend-web

npm run dev                 # Development server
npm run build               # Production build
npm run start               # Start production server
npm run lint                # Run ESLint
```

## 🐳 Docker Deployment

### Local Development with Docker

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild images
docker-compose up -d --build
```

### Production Build

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Run in production mode
docker-compose -f docker-compose.prod.yml up -d
```

### Manual Docker Commands

```bash
# Build backend image
docker build -t backend-api:latest ./apps/backend-api

# Build frontend image
docker build -t frontend-web:latest ./apps/frontend-web

# Run backend
docker run -d -p 8080:8080 \
  --name backend-api \
  -e SPRING_PROFILES_ACTIVE=prod \
  backend-api:latest

# Run frontend
docker run -d -p 3000:3000 \
  --name frontend-web \
  -e NEXT_PUBLIC_API_URL=http://localhost:8080/api \
  frontend-web:latest
```

## ☁️ AWS Cloud Deployment

### Prerequisites

1. AWS Account with CLI configured
2. Terraform installed
3. Docker installed

### Deployment Steps

#### 1. Configure AWS Credentials

```bash
aws configure
# Enter Access Key, Secret Key, Region (us-east-1)
```

#### 2. Deploy Infrastructure

```bash
cd infrastructure/terraform

# Initialize Terraform
terraform init

# Plan deployment
terraform plan

# Apply infrastructure
terraform apply
```

#### 3. Build and Push Docker Images

```bash
# Login to ECR
aws ecr get-login-password --region us-east-1 | \
  docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com

# Build and push backend
docker build -t backend-api:latest ./apps/backend-api
docker tag backend-api:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/backend-api:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/backend-api:latest

# Build and push frontend
docker build -t frontend-web:latest ./apps/frontend-web
docker tag frontend-web:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/frontend-web:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/frontend-web:latest
```

#### 4. Deploy Frontend to S3

```bash
# Build frontend
cd apps/frontend-web
npm run build

# Upload to S3
aws s3 sync .next/standalone s3://your-frontend-bucket/
aws s3 sync .next/static s3://your-frontend-bucket/_next/static/
aws s3 sync public s3://your-frontend-bucket/

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

#### 5. Update ECS Services

```bash
# Update backend service
aws ecs update-service \
  --cluster weather-country-cluster \
  --service backend-api-service \
  --force-new-deployment

# Update frontend service (if using ECS)
aws ecs update-service \
  --cluster weather-country-cluster \
  --service frontend-web-service \
  --force-new-deployment
```

### AWS Architecture Components

- **VPC**: Isolated network with public/private subnets
- **ECS Fargate**: Serverless container hosting
- **ALB**: Application Load Balancer
- **S3**: Static website hosting
- **CloudFront**: Global CDN
- **RDS**: Relational database (optional)
- **CloudWatch**: Logs and metrics
- **Parameter Store**: Secrets management
- **Route 53**: DNS management
- **ACM**: SSL/TLS certificates

## 🔐 Environment Variables

### Backend Environment Variables

See [apps/backend-api/.env.example](apps/backend-api/.env.example) for all available options.

**Required:**
- `SPRING_PROFILES_ACTIVE` - Active profile (dev/prod)
- `SERVER_PORT` - Server port (default: 8080)
- `CORS_ALLOWED_ORIGINS` - Allowed CORS origins

**External APIs:**
- `WEATHER_API_URL` - Weather API base URL
- `GEOCODING_API_URL` - Geocoding API URL
- `COUNTRY_API_URL` - Country API URL

### Frontend Environment Variables

See [apps/frontend-web/.env.example](apps/frontend-web/.env.example) for all available options.

**Required:**
- `NEXT_PUBLIC_API_URL` - Backend API URL

**Optional:**
- `NEXT_PUBLIC_APP_ENV` - Environment name
- `NEXT_PUBLIC_ENABLE_ANALYTICS` - Enable analytics
- `NEXT_PUBLIC_ENABLE_ERROR_TRACKING` - Enable error tracking

## 📚 API Documentation

### Swagger UI

Once the backend is running, access interactive API documentation:

- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **OpenAPI JSON**: http://localhost:8080/api-docs

### API Endpoints

#### Weather API

```http
GET /api/weather?city={city}
```

**Example:**
```bash
curl http://localhost:8080/api/weather?city=London
```

**Response:**
```json
{
  "city": "London",
  "temperature": 15.5,
  "humidity": 72,
  "windSpeed": 12.3,
  "description": "Partly cloudy",
  "latitude": 51.5074,
  "longitude": -0.1278
}
```

#### Country API

```http
GET /api/country/{country}
```

**Example:**
```bash
curl http://localhost:8080/api/country/France
```

**Response:**
```json
{
  "name": {
    "common": "France",
    "official": "French Republic"
  },
  "capitals": ["Paris"],
  "population": 67390000,
  "region": "Europe",
  "subregion": "Western Europe",
  "languages": {
    "fra": "French"
  },
  "currencies": {
    "EUR": {
      "name": "Euro",
      "symbol": "€"
    }
  },
  "area": 551695.0,
  "timezones": ["UTC+01:00"],
  "flag": "🇫🇷"
}
```

### Health Check Endpoints

```http
GET /actuator/health          # Overall health
GET /actuator/metrics         # Application metrics
GET /health/live              # Liveness probe
GET /health/ready             # Readiness probe
GET /actuator/prometheus      # Prometheus metrics
```

## 📊 Logging & Observability

### Backend Logging

- **Development**: Colored console output with debug information
- **Production**: JSON format for CloudWatch integration
- **Log Rotation**: Automatic rotation (10MB max, 30 days retention)
- **Correlation IDs**: Request tracking across services

**Log Levels:**
- `DEBUG` - Detailed debugging information (dev only)
- `INFO` - General operational information
- `WARN` - Warning messages
- `ERROR` - Error conditions

### Frontend Logging

- **Client-side Logger**: Structured logging with correlation IDs
- **API Call Tracking**: Request/response logging with duration
- **Error Tracking**: Production error reporting
- **Performance Monitoring**: Web Vitals tracking

### Accessing Logs

```bash
# Docker logs
docker-compose logs -f backend-api
docker-compose logs -f frontend-web

# CloudWatch Logs (AWS)
aws logs tail /ecs/backend-api --follow
aws logs tail /ecs/frontend-web --follow
```

## 📈 Monitoring

### Backend Metrics

- **JVM Metrics**: Memory, GC, threads
- **HTTP Metrics**: Request count, duration, errors
- **Custom Metrics**: Business-specific metrics
- **Prometheus**: Metrics endpoint at `/actuator/prometheus`

### Frontend Performance

- **Web Vitals**: FCP, LCP, FID, CLS, TTFB
- **API Performance**: Response times and error rates
- **User Experience**: Performance ratings (good/needs-improvement/poor)

### CloudWatch Dashboards

Pre-configured dashboards for:
- Application health
- Request latency
- Error rates
- Resource utilization
- Custom business metrics

## 🧪 Testing

### Backend Tests

```bash
cd apps/backend-api

# Run all tests
./gradlew test

# Run specific test
./gradlew test --tests WeatherServiceTest

# Run with coverage
./gradlew test jacocoTestReport
```

### Frontend Tests

```bash
cd apps/frontend-web

# Run tests (when configured)
npm test

# Run linting
npm run lint
```

## 🔄 CI/CD Pipeline

### GitHub Actions Workflows

The project includes automated CI/CD pipelines:

1. **CI Pipeline** (`.github/workflows/ci.yml`)
   - Lint and code quality checks
   - Build and test
   - Security scanning
   - Docker image build

2. **CD Pipeline - Staging** (`.github/workflows/cd-staging.yml`)
   - Auto-deploy to staging on merge
   - Infrastructure updates
   - ECR image push
   - ECS service update

3. **CD Pipeline - Production** (`.github/workflows/cd-production.yml`)
   - Manual approval required
   - Production deployment
   - CloudFront invalidation
   - Health check verification

### Pipeline Triggers

- **Pull Request**: Run CI checks
- **Merge to main**: Deploy to staging
- **Release tag**: Deploy to production (manual approval)

## 🔧 Troubleshooting

### Common Issues

**Backend won't start:**
```bash
# Check if port 8080 is in use
netstat -ano | findstr :8080

# Check application logs
tail -f apps/backend-api/logs/backend-api.log
```

**Frontend can't connect to backend:**
```bash
# Verify backend is running
curl http://localhost:8080/actuator/health

# Check CORS configuration
# Ensure CORS_ALLOWED_ORIGINS includes http://localhost:3000
```

**Docker build fails:**
```bash
# Clear Docker cache
docker system prune -a

# Rebuild without cache
docker-compose build --no-cache
```

**AWS Deployment Issues:**
```bash
# Check ECS task logs
aws ecs describe-tasks --cluster weather-country-cluster

# Verify ECR repository exists
aws ecr describe-repositories

# Check Terraform state
terraform state list
```

### Health Check URLs

- Backend: http://localhost:8080/actuator/health
- Frontend: http://localhost:3000
- Swagger: http://localhost:8080/swagger-ui.html

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- **Backend**: Follow Spring Boot and Java best practices
- **Frontend**: ESLint configuration, Prettier formatting
- **Commits**: Conventional commit messages

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/weather-country-explorer/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/weather-country-explorer/discussions)
- **Email**: support@example.com

---

**Built with ❤️ using Spring Boot, Next.js, and AWS**

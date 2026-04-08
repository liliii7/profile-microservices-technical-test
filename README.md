# Profile Microservices

Two TypeScript microservices for profile management, secured with HTTPS (TLS 1.2+), JWT, and API key-pair authentication.

## Architecture

```
Client
  │
  ├─► Profile Query Service :3001   GET /profiles/me   [Bearer JWT]
  │         │
  │         └─► Profile Command Service :4001   [Basic Auth: API Key + Secret]
  │
  └─► Profile Command Service :4001
        POST   /profiles              [Basic Auth]  → returns JWT
        PUT    /profiles/:id          [Bearer JWT]
        DELETE /profiles/:id          [Bearer JWT]
        POST   /auth/refresh-token    [Basic Auth]  → returns new JWT

```

## Security Model

```
Layer	Mechanism
Client → Command Service create	Basic Auth (API Key:API Secret)
Client → Query Service / Command Service protected operations	Bearer JWT
Query Service → Command Service internal	Basic Auth (shared API Key:API Secret)
Transport	HTTPS / TLS 1.2+ with self-signed certs

```

## Quick Start (Docker Compose)

### 1. Generate TLS certificates

```bash
chmod +x generate-certs.sh && ./generate-certs.sh
```

### 2. Configure environment

```bash
cp .env.example .env
# Edit .env with your values
```

### 3. Run

```bash
docker compose up --build
```

### Create .env files for each service based on .env.example.

## Endpoints

### Profile Command Service(`https://localhost:4001`)

| Method | Path                  | Auth       | Description                                    |
| ------ | --------------------- | ---------- | ---------------------------------------------- |
| POST   | `/api/profiles`       | Basic Auth | Create profile, returns JWT                    |
| PUT    | `/api/profiles/:id`   | Bearer JWT | Update own profile                             |
| DELETE | `/api/profiles/:id`   | Bearer JWT | Delete own profile                             |
| POST   | `/auth/refresh-token` | —          | Basic Auth Reissue JWT for an existing profile |
| GET    | `/health`             | —          | Health check                                   |
| GET    | `/api/profiles`       | Basic Auth | List all profiles (internal)                   |
| GET    | `/api/profiles/:id`   | Basic Auth | Get profile by ID (internal)                   |

### Profile Query Service(`https://localhost:4001`)

| GET | `/health` | — | Health check |
| GET | `/profiles/me` | — | Bearer JWT Get own profile |
| GET | `/profiles` | Bearer JWT List all profiles |

### Example Flow

```bash
# 1. Create a profile (Basic Auth: base64 of "apikey:apisecret")

curl -k -X POST https://localhost:4001/profiles \
 -H "Authorization: Basic $(echo -n 'your-api-key:your-api-secret' | base64)" \
 -H "Content-Type: application/json" \
 -d '{
"name": "John",
"lastName": "Doe",
"cellphone": "+1234567890",
"email": "john@example.com",
"address": "123 Main St"
}'

# Response includes: { profile: {...}, token: "eyJ..." }

# 2. Get profile via Query Service using the JWT

curl -k https://localhost:3001/profiles/me \
 -H "Authorization: Bearer eyJ..."

# 3. Update profile

curl -k -X PUT https://localhost:4001/profiles/<profileId> \
 -H "Authorization: Bearer eyJ..." \
 -H "Content-Type: application/json" \
 -d '{ "address": "456 New St" }'

# 4. Refresh token

curl -k -X POST https://localhost:4001/auth/refresh-token \
 -H "Authorization: Basic $(echo -n 'your-api-key:your-api-secret' | base64)" \
 -H "Content-Type: application/json" \
 -d '{ "email": "john@example.com" }'

# 5. Delete profile

curl -k -X DELETE https://localhost:4001/profiles/<profileId> \
 -H "Authorization: Bearer eyJ..."
Kubernetes Deployment
Prerequisites
Running Kubernetes cluster (minikube, kind, etc.)
Built Docker images
TLS certificates available inside each service image or mounted appropriately
Setup
```

## Kubernetes Deployment

### Prerequisites

- Running Kubernetes cluster (minikube, kind, etc.)
- Built Docker images

```bash
# 1. Apply namespace

kubectl apply -f k8s/namespace.yaml

# 2. Create secrets

kubectl create secret generic profile-secrets \
 --namespace profile-system \
 --from-literal=JWT_SECRET='your-jwt-secret' \
 --from-literal=API_KEY='your-api-key' \
 --from-literal=API_SECRET='your-api-secret'

# 3. Build images (if using minikube)

eval $(minikube docker-env)
docker build -t profile-command-service:latest ./profile-command-service
docker build -t profile-query-service:latest ./profile-query-service

# 4. Apply manifests

kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/mongodb-deployment.yaml
kubectl apply -f k8s/mongodb-service.yaml
kubectl apply -f k8s/command-deployment.yaml
kubectl apply -f k8s/command-service.yaml
kubectl apply -f k8s/query-deployment.yaml
kubectl apply -f k8s/query-service.yaml
Optional local access with port-forward
kubectl port-forward svc/command-service 4001:4001 -n profile-system
kubectl port-forward svc/query-service 3001:3001 -n profile-system
```

## Profile Schema

```typescript
{
  name: string; // required
  lastName: string; // required
  cellphone: string; // required
  email: string; // required, unique
  address: string; // required
  createdAt: Date;
  updatedAt: Date;
}
```

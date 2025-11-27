# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This repository contains two main systems:

1. **Infinite AI Security Platform** (`infinite_ai_security/`) - An enterprise-grade security platform with AI threat detection
2. **DataCenter Management System** (`final_system/`) - A simpler datacenter monitoring and control system

Both systems are Python-based with FastAPI backends and include web dashboards for monitoring and management.

## Common Development Commands

### Infinite AI Security Platform

```powershell
# Navigate to project directory
cd infinite_ai_security

# Install dependencies
python -m pip install -r requirements.txt

# Quick start (automated setup and launch)
python quick_start_v2.py

# Run main application (V2 with enhanced security)
python main_v2.py

# Run all-in-one launcher (complete setup)
python run_all_in_one.py

# Run security tests
python run_security_tests.py

# Run test suite
pytest

# Run specific test file
pytest tests/test_api.py
```

### DataCenter Management System

```powershell
# Navigate to datacenter system
cd final_system

# Simple start (100% reliable)
python datacenter_final.py

# Run with MongoDB (alternative)
python datacenter_mongodb_fixed.py

# Run all components
python run_all.py

# Run tests
python test_final.py
```

### Starting from Root Directory

```powershell
# Quick start for Infinite AI platform
python start_infinite_ai.py
```

## Architecture Overview

### Infinite AI Security Platform

**Multi-tier architecture with the following layers:**

- **API Layer**: FastAPI V2 application with Pydantic V2 models
  - Main entry: `main_v2.py`
  - Enhanced authentication with JWT, MFA, session management
  - Real-time WebSocket support for threat notifications

- **Database Layer**: 
  - PostgreSQL (preferred) via pg8000
  - SQLite fallback for development
  - Optional MongoDB integration for audit mirroring
  - Configure via environment variables: `DB_BACKEND`, `PG_HOST`, `PG_USER`, `PG_PASSWORD`, `PG_DATABASE`

- **Security Components**:
  - Enhanced authentication: `security/enhanced_auth.py`
  - Input validation: `security/input_validator.py`
  - 20-layer security framework (see `TECHNICAL_ARCHITECTURE.md`)
  - Rate limiting, IP blocking, session management

- **AI Agents** (`ai_agents/`):
  - GPT-5, Claude, Grok, Mistral (simulated implementations)
  - Smart dispatcher for intelligent task routing
  - Load balancer for performance optimization

- **Security Engine** (multi-language):
  - Go scanner: `security_engine/scanner_go/`
  - Rust labyrinth: `security_engine/labyrinth_rust/`
  - C++ detector: `security_engine/detector_cpp/`
  - Assembly optimizations: `security_engine/asm_core/`

- **Frontend Dashboard**:
  - React 18+ with TypeScript
  - Location: `dashboard/`
  - Build with Vite
  - NASA Mission Control inspired design

### DataCenter Management System

**Simpler architecture focused on reliability:**

- Single-file backend: `datacenter_final.py` (HTTP server + SQLite)
- Web dashboard served at port 8080
- RESTful API for node management and metrics
- Simple agent for system monitoring (CPU/RAM/Disk)

## Database Strategy

### Infinite AI Platform

The system uses **PostgreSQL as the primary database** with optional MongoDB for audit mirroring:

**Tables:**
- `users` - User accounts with MFA, failed login tracking
- `threats` - Detected threats with full context
- `security_events` - All security-related events
- `sessions` - Active user sessions
- `stats` - System-wide statistics

**Connection:**
```python
# Set via environment variables
DB_BACKEND=postgres
PG_HOST=127.0.0.1
PG_PORT=5432
PG_USER=postgres
PG_PASSWORD=postgres
PG_DATABASE=infinite_ai
```

### DataCenter System

Simple SQLite database (`final_datacenter.db`) with a `nodes` table for server management.

## Testing

### Test Files

- **API Tests**: `tests/test_api.py`, `tests/test_agents.py`
- **Integration Tests**: `tests/integration/test_system.py`
- **Security Tests**: `testing/security_test_suite.py`, `testing/penetration_test.py`
- **Load Tests**: `testing/load_test_suite.py`
- **DataCenter Tests**: `final_system/test_final.py`, `final_system/test_mongodb.py`

### Running Tests

```powershell
# Run all tests with pytest
pytest

# Run specific test suite
python testing/security_test_suite.py

# Run penetration tests
python testing/penetration_test.py

# Run load tests
python testing/load_test_suite.py
```

**Note**: Some tests require the server to be running. Start the main application in one terminal, then run tests in another.

## Configuration & Environment

### Infinite AI Platform

Environment variables are configured in `.env` file:

**Critical Security Settings:**
- `JWT_SECRET_KEY` - JWT token secret (change in production)
- `JWT_REFRESH_SECRET` - Refresh token secret
- `ACCESS_TOKEN_EXPIRE_MINUTES=15`
- `REFRESH_TOKEN_EXPIRE_DAYS=7`

**Rate Limiting:**
- `MAX_LOGIN_ATTEMPTS=5`
- `LOCKOUT_DURATION_MINUTES=15`
- `DEFAULT_RATE_LIMIT=100`

**Database:**
- `DB_BACKEND=postgres` (or `sqlite`)
- PostgreSQL connection parameters (PG_HOST, PG_USER, etc.)
- `MONGO_URI` - Optional MongoDB connection

**Server:**
- `HOST=127.0.0.1`
- `PORT=8000`
- `DEBUG=false`

## Port Allocation

- **8000-8100**: Infinite AI Platform (auto-detects free port)
- **8080**: DataCenter backend (with fallback to 8081, 8082)
- **9090**: Agent service (with fallback to 9091, 9092)
- **3000**: Web dashboard for datacenter system

## Security Features

### Multi-Layer Security (20 layers)

**Layers 1-5 (Network):**
- IP whitelist (localhost, private networks)
- Rate limiting (100 req/min, endpoint-specific)
- API authentication (JWT with refresh tokens)
- Command validation (whitelist approach)
- SQL injection protection

**Layers 6-10 (Application):**
- XSS protection
- CSRF protection with tokens
- Input validation (length, format)
- Output encoding
- Session management (30-min timeout)

**Layers 11-15 (Advanced):**
- Encryption (at rest & in transit)
- Audit logging (90-day retention)
- Intrusion detection
- DDoS protection
- Malware scanning

**Layers 16-20 (Enterprise):**
- Vulnerability assessment
- Penetration testing
- 24/7 monitoring
- Incident response
- Compliance (SOC2, ISO27001)

### Authentication System

**Features:**
- Bcrypt password hashing
- JWT tokens with expiration
- Refresh token mechanism
- MFA support (TOTP)
- Account lockout after failed attempts
- Session tracking

**Default Credentials:**
- Username: `admin`
- Password: `admin123`
- **Change these in production**

## Code Structure Patterns

### FastAPI Dependency Injection

The codebase uses FastAPI's dependency system for authentication:

```python
async def get_current_user(
    request: Request, 
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    # Validates JWT token and returns user info
    pass

@app.post("/api/analyze")
async def analyze_threat(
    request: Request,
    data: Dict[str, Any],
    current_user: dict = Depends(get_current_user)
):
    # Protected endpoint
    pass
```

### Database Context Managers

Both systems use context managers for safe database operations:

```python
@contextmanager
def get_connection(self):
    conn = pg8000.connect(...)
    try:
        yield conn
    finally:
        conn.close()

# Usage
with db.get_connection() as conn:
    cur = conn.cursor()
    cur.execute("SELECT ...")
```

### WebSocket Management

Real-time updates use a connection manager pattern:

```python
manager = ConnectionManager()

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            await manager.broadcast(json.dumps(notification))
    except WebSocketDisconnect:
        manager.disconnect(websocket)
```

## Development Workflow

1. **Setup**: Run `quick_start_v2.py` for automated environment setup
2. **Development**: Edit code, server auto-reloads with uvicorn
3. **Testing**: Run pytest or specific test suites
4. **Security Validation**: Run `run_security_tests.py` before commits

## Deployment

### Docker Support

```powershell
# Build containers (see deployment/ directory)
docker-compose up -d

# Or use production config
docker-compose -f docker-compose.production.yml up -d
```

### Kubernetes

Manifests available in `infinite_ai_security/deployment/k8s/`

## Implementation Status

**Completed:**
- ✅ FastAPI V2 backend with enhanced security
- ✅ PostgreSQL database integration
- ✅ JWT authentication with MFA support
- ✅ Input validation and threat detection
- ✅ Rate limiting and IP blocking
- ✅ WebSocket real-time updates
- ✅ Comprehensive test suite

**Partial:**
- 🔄 Multi-language security engine (Go/Rust/C++ code exists, integration partial)
- 🔄 AI agents (framework ready, API integrations simulated)
- 🔄 React dashboard (components exist, needs integration)

**Planned:**
- 📋 Production Kubernetes deployment
- 📋 External security audit
- 📋 Load balancer configuration
- 📋 CI/CD pipeline completion

See `IMPLEMENTATION_STATUS.md` for detailed status.

## Key Files Reference

- **Main Applications**: `main_v2.py`, `datacenter_final.py`
- **Launcher Scripts**: `quick_start_v2.py`, `run_all_in_one.py`, `start_infinite_ai.py`
- **Configuration**: `.env`, `config.py`
- **Documentation**: `README_COMPLETE.md`, `TECHNICAL_ARCHITECTURE.md`, `PROJECT_DOCUMENTATION.md`
- **Tests**: `tests/`, `testing/`, `final_system/test_*.py`

## Troubleshooting

**Port Already in Use:**
- The system auto-detects free ports between 8000-8100
- Manually specify: Set `PORT=8001` in `.env`

**Database Connection Issues:**
- Check PostgreSQL is running: `pg_isready`
- Verify credentials in `.env`
- Fallback to SQLite by setting `DB_BACKEND=sqlite` (not recommended for production)

**Missing Dependencies:**
- Run: `pip install -r requirements.txt`
- For enhanced security: `pip install bcrypt PyJWT pyotp`

**Enhanced Security Not Available:**
- Ensure security modules exist: `security/enhanced_auth.py`, `security/input_validator.py`
- Install dependencies: `pip install bcrypt PyJWT pyotp qrcode`
- System falls back to basic mode if modules missing

## Windows-Specific Notes

- Use PowerShell for all commands
- File paths use backslashes (`C:\ai-p\`)
- Use `python` instead of `python3`
- Some shell scripts (`.sh` files) may need Git Bash or WSL to run

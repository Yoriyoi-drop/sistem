# AI Global - AI Orchestration Platform

AI Global is a comprehensive platform for orchestrating AI workflows using LangGraph and n8n, with multi-language support and regional optimization for the Asia-Pacific market.

## 🚀 Features

- **LangGraph Integration**: Advanced AI workflow orchestration
- **n8n Integration**: Workflow automation capabilities  
- **Multi-language Support**: Optimized for Asian languages and markets
- **Regional Pricing**: Different pricing models for different regions
- **Real-time Dashboard**: Monitor and track your AI workflows
- **Scalable Architecture**: Built with cloud-native technologies

## 🛠️ Tech Stack

- **Frontend**: React (Next.js 15)
- **Backend**: Node.js (Express)
- **Database**: PostgreSQL
- **Caching**: Redis
- **AI Integration**: LangGraph & n8n SDK
- **Styling**: Tailwind CSS
- **Charts**: Recharts

## 📁 Project Structure

```
project-ai-global/
├── frontend/                 # React (Next.js) app
│   ├── public/               # Static assets
│   ├── src/
│   │   ├── app/              # Next.js 13+ app router
│   │   ├── components/       # React components
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # Utilities and API wrappers
│   │   └── styles/           # Global styles
├── backend/                  # Node.js (Express) API
│   ├── src/
│   │   ├── config/           # Database and Redis config
│   │   ├── routes/           # API route definitions
│   │   ├── controllers/      # Request handlers
│   │   ├── services/         # Business logic
│   │   ├── middleware/       # Express middleware
│   │   └── models/           # Database models
├── docs/                     # Documentation
├── docker-compose.yml        # Docker configuration
└── .env                      # Environment variables
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL
- Redis
- Docker (optional, for containerized deployment)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd project-ai-global
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
```

3. Install backend dependencies:
```bash
cd ../backend
npm install
```

4. Set up environment variables:
```bash
cp .env.example .env
# Update the .env file with your configuration
```

5. Start the services:
```bash
# In backend directory
npm run dev

# In frontend directory
npm run dev
```

## 🌐 API Endpoints

### Pricing
- `GET /api/pricing` - Get all pricing plans
- `GET /api/pricing/region/:regionCode` - Get pricing for a specific region
- `POST /api/pricing/estimate` - Calculate pricing estimate

### LangGraph
- `GET /api/langgraph/status` - Get LangGraph service status
- `POST /api/langgraph/execute` - Execute a LangGraph workflow
- `GET /api/langgraph/history` - Get execution history

### n8n
- `GET /api/n8n/status` - Get n8n service status
- `POST /api/n8n/execute` - Execute an n8n workflow
- `GET /api/n8n/history` - Get execution history

## 🐳 Docker Deployment

Use Docker Compose to run the entire application stack:

```bash
docker-compose up --build
```

## 🌍 Multi-language Support

The application supports multiple languages with a focus on Asia-Pacific regions:
- English
- Indonesian
- Japanese
- Korean
- Chinese
- Thai
- Vietnamese

## 📊 Regional Optimization

- Different pricing models per region
- Optimized for local regulations and requirements
- CDN support for faster content delivery in Asia
- Local payment methods integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature/feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
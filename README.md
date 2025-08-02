# 🥗 NutriCoach.AI - Personalized Diet Planner

A comprehensive AI-powered nutrition application that provides personalized meal planning, nutrition analysis, and smart food recommendations.

## ✨ Features

### 🤖 AI-Powered Nutrition Intelligence
- **Personalized Meal Plans** - Generate custom 7-day meal plans based on your goals
- **Smart Label Scanner** - Analyze nutrition labels with AI insights
- **Nutrition Q&A Chat** - Get instant answers to nutrition questions
- **Food Alternatives** - Discover healthier alternatives for any food

### 🎨 Modern User Experience
- Beautiful, responsive design with smooth animations
- Intuitive onboarding flow
- Real-time progress tracking
- Mobile-optimized interface

### 🔧 Technical Features
- Full-stack Next.js 14 application
- RESTful API with Express.js backend
- OpenAI GPT integration for AI features
- TypeScript for type safety
- TailwindCSS for styling
- Framer Motion for animations

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- OpenAI API key (optional - works with mock data)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Divya199808/nutricoach-ai.git
cd nutricoach-ai
```

2. **Install dependencies**
```bash
# Frontend dependencies
npm install

# Backend dependencies
cd backend
npm install
cd ..
```

3. **Environment Setup**
```bash
# Backend environment
cd backend
cp .env.example .env
# Add your OpenAI API key to .env file (optional)
cd ..
```

4. **Start the application**
```bash
# Start backend (Terminal 1)
cd backend
npm run dev

# Start frontend (Terminal 2)
npm run dev
```

5. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3002

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **React Query** - Data fetching and caching
- **React Hook Form** - Form handling
- **Zustand** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **OpenAI API** - AI-powered features
- **Winston** - Logging
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API protection

## 📱 API Endpoints

### AI Services
- `POST /api/ai/meal-plan` - Generate personalized meal plans
- `POST /api/ai/analyze` - Analyze nutrition labels
- `POST /api/ai/ask` - Ask nutrition questions
- `POST /api/ai/alternatives` - Get food alternatives
- `GET /api/ai/test` - Test AI service connectivity

### Health & Monitoring
- `GET /health` - Application health check
- `GET /api/health` - Detailed health status

## 🔐 Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=3002
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-3.5-turbo
FRONTEND_URL=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## 🚀 Deployment

### Vercel (Frontend)
```bash
npm run build
vercel --prod
```

### Railway/Render (Backend)
```bash
cd backend
npm start
```

## 🧪 Features Demo

### Mock Data Mode
The application works fully with realistic mock data when OpenAI API is not available:
- Professional-quality nutrition responses
- Realistic meal plans and recipes
- Complete user experience without API costs

### Real AI Mode
With OpenAI API key configured:
- Dynamic, personalized responses
- Real-time nutrition analysis
- Custom meal plan generation

## 📝 License

MIT License - see [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Divya Shree**
- GitHub: [@Divya199808](https://github.com/Divya199808)
- Email: divyashreedcs@gmail.com

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or need help, please:
1. Check the [Issues](https://github.com/Divya199808/nutricoach-ai/issues) page
2. Create a new issue if needed
3. Contact the developer

---

⭐ **Star this repository if you found it helpful!** 
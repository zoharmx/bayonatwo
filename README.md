# Bayona Law Group - MVP Website

A cutting-edge, bilingual personal injury law firm website built with Next.js 15, featuring an AI-powered virtual assistant, real-time WhatsApp notifications, and comprehensive client management tools.

## 🚀 Features

### Core Features
- **Bilingual Support** (English/Spanish) with seamless language switching
- **AI-Powered Virtual Assistant** - Advanced chatbot for lead qualification and client support
- **Real-time WhatsApp Notifications** via Twilio integration
- **Online Appointment Scheduling** System
- **Compensation Calculator** for case value estimation
- **Dynamic Blog/News Section** for legal content
- **Client Testimonials** with interactive carousel
- **Mobile-First Responsive Design**

### Technical Features
- **Database**: Prisma ORM with SQLite
- **UI Components**: Tailwind CSS + shadcn/ui
- **AI Integration**: ZAI Web Dev SDK for intelligent responses
- **Real-time Communication**: Socket.io support
- **TypeScript**: Full type safety
- **SEO Optimized**: Meta tags and structured data

## 📋 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── lead/          # Lead capture with WhatsApp
│   │   └── appointment/   # Appointment scheduling
│   └── page.tsx          # Main landing page
├── components/
│   ├── ui/               # Reusable UI components
│   ├── ChatBot.tsx       # AI virtual assistant
│   ├── BlogSection.tsx   # Legal blog/news
│   ├── CompensationCalculator.tsx
│   ├── TestimonialsSection.tsx
│   └── AppointmentScheduler.tsx
├── lib/
│   ├── db.ts            # Prisma client
│   └── utils.ts         # Utility functions
└── prisma/
    └── schema.prisma    # Database schema
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone and install dependencies**
```bash
npm install
```

2. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
DATABASE_URL="file:./dev.db"
TWILIO_ACCOUNT_SID="your_twilio_account_sid"
TWILIO_AUTH_TOKEN="your_twilio_auth_token"
TWILIO_PHONE_NUMBER="your_twilio_whatsapp_number"
TARGET_PHONE_NUMBER="+13236323061"
```

3. **Initialize database**
```bash
npm run db:push
```

4. **Start development server**
```bash
npm run dev
```

Visit `http://localhost:3000` to view the application.

## 🤖 AI Features

### Virtual Assistant Capabilities
- **Lead Qualification**: Automatically categorizes and prioritizes leads
- **Appointment Booking**: Handles scheduling requests
- **Case Evaluation**: Provides preliminary assessments
- **Bilingual Support**: Responds in English or Spanish
- **24/7 Availability**: Always online to help potential clients

### AI-Powered Lead Scoring
The system uses ZAI Web Dev SDK to:
- Analyze incoming leads for urgency and value
- Provide case recommendations
- Generate follow-up questions for attorneys
- Estimate potential compensation ranges

## 📱 WhatsApp Integration

### Automatic Notifications
When a user submits a form:
1. Lead is saved to database
2. AI analyzes and scores the lead
3. WhatsApp message is sent to Eber Bayona
4. Message includes all relevant case details
5. Lead is marked as "WhatsApp sent" in database

### Message Format
```
🚨 NEW LEAD FROM BAYONA LAW 🚨

👤 Name: John Doe
📧 Email: john@example.com
📱 Phone: (555) 123-4567
⚖️ Case Type: Car Accident
📝 Description: Rear-ended at intersection...

Contact ASAP!
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue-600 (#2563eb)
- **Secondary**: Gray-50/100
- **Accent**: Green-600 (success)
- **Warning**: Yellow-400/50

### Typography
- **Headings**: Inter, bold
- **Body**: Inter, regular
- **Responsive**: 16px base, scaling up/down

### Components
- Built with shadcn/ui components
- Fully accessible with ARIA labels
- Dark mode support ready
- Mobile-first responsive design

## 📊 Database Schema

### Tables
- **leads**: Client inquiries and contact information
- **appointments**: Scheduled consultations
- **testimonials**: Client reviews and success stories
- **blog_posts**: Legal articles and news

### Relationships
- Appointments can reference leads
- All tables support bilingual content
- Timestamps for tracking and analytics

## 🔧 API Endpoints

### POST /api/lead
- Captures new leads from contact forms
- Sends WhatsApp notifications
- AI analysis and scoring
- Saves to database

### POST /api/appointment
- Schedules new appointments
- Sends confirmation notifications
- AI preparation for consultation
- Calendar integration ready

## 🌐 Deployment

### Environment Setup
1. Set all environment variables
2. Run database migrations
3. Configure Twilio webhook
4. Set up custom domain

### Build Commands
```bash
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Code quality check
```

## 📈 Performance Features

- **Optimized Images**: Next.js Image component
- **Lazy Loading**: Components load as needed
- **Code Splitting**: Automatic route-based splitting
- **Caching**: Aggressive caching strategies
- **SEO**: Meta tags and structured data

## 🔒 Security Features

- **Input Validation**: Zod schemas
- **SQL Injection Prevention**: Prisma ORM
- **XSS Protection**: React's built-in protection
- **Rate Limiting**: Ready for implementation
- **HTTPS**: Enforced in production

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make your changes
4. Add tests if applicable
5. Submit pull request

## 📞 Contact

**Eber Bayona - Trial Attorney**
- Phone: 1 (323) 632-3061
- Email: eberbayona@gmail.com
- Address: 19800 MacArthur Blvd, Ste 300, Irvine, CA 92612

## 📄 License

This project is proprietary to Bayona Law Group.

---

**Built with ❤️ for Bayona Law Group**
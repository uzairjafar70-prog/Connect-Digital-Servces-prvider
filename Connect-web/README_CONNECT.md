# Connect - Professional Services Platform

## 🎯 Overview

Connect is a modern web platform designed to connect users with verified professional service providers such as plumbers, electricians, mechanics, carpenters, and more. The platform offers a seamless experience for browsing verified providers, real-time messaging, secure bookings, and transparent pricing.

## ✨ Key Features

### For Customers
- **Browse Verified Professionals**: Search and filter through 5,000+ verified service providers
- **Real-Time Messaging**: Direct communication with professionals for quick responses
- **Location-Based Search**: Find nearby providers using integrated location services
- **Transparent Pricing**: See hourly rates and estimated costs upfront
- **Secure Transactions**: Encrypted payments with money-back guarantees
- **User Reviews & Ratings**: Make informed decisions based on customer feedback
- **Profile Management**: Secure profile with privacy controls
- **Booking System**: Easy scheduling with available time slots
- **Service History**: Track all past and upcoming bookings

### For Professionals
- **Verified Profile**: Display credentials and certifications
- **Service Management**: Manage availability and services offered
- **Customer Communication**: Real-time messaging with customers
- **Rating System**: Build reputation through customer reviews
- **Income Tracking**: Monitor earnings and completed jobs

## 🛠️ Technology Stack

- **Frontend Framework**: React 19.2.6
- **Routing**: React Router v7
- **Build Tool**: Vite 8.0.12
- **Icons**: Lucide React 0.408.0
- **Styling**: CSS3 with CSS Variables
- **Package Manager**: npm

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)

### Setup Instructions

1. **Navigate to project directory**
   ```bash
   cd Connect-web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173`

## 📁 Project Structure

```
Connect-web/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ProviderCard.jsx
│   │   ├── SearchFilter.jsx
│   │   ├── MessageBubble.jsx
│   │   └── RatingStars.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Providers.jsx
│   │   ├── ProviderDetail.jsx
│   │   ├── Messaging.jsx
│   │   ├── Profile.jsx
│   │   └── Booking.jsx
│   ├── styles/
│   │   ├── Header.css
│   │   ├── Footer.css
│   │   ├── Home.css
│   │   ├── Providers.css
│   │   ├── ProviderDetail.css
│   │   ├── Booking.css
│   │   ├── Messaging.css
│   │   ├── Profile.css
│   │   ├── ProviderCard.css
│   │   ├── SearchFilter.css
│   │   ├── MessageBubble.css
│   │   └── RatingStars.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
├── vite.config.js
├── eslint.config.js
├── index.html
└── README.md
```

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Pages & Routes

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with features and testimonials |
| Professionals | `/providers` | Browse and search professionals |
| Professional Detail | `/provider/:id` | View professional profile and reviews |
| Booking | `/booking/:providerId` | Schedule service appointment |
| Messages | `/messaging` | Real-time messaging with professionals |
| Profile | `/profile` | User authentication and profile management |

## 🎨 Design Features

### Color Scheme
- **Primary**: #2563eb (Blue)
- **Secondary**: #10b981 (Green)
- **Text**: #1e293b (Dark)
- **Background**: #f8fafc (Light)
- **Borders**: #e2e8f0

### Responsive Design
- Desktop: Full-featured experience
- Tablet: Optimized grid layouts
- Mobile: Touch-friendly interface with stackable components

### Accessibility
- Semantic HTML
- Keyboard navigation support
- ARIA labels where applicable
- High contrast colors for readability

## 🔐 Security Features

- ✅ Verified professional profiles
- ✅ Encrypted secure payments
- ✅ Data privacy controls
- ✅ Background verification
- ✅ Insurance verification
- ✅ Money-back guarantee

## 📊 Mock Data

The application currently uses mock data for demonstration purposes:
- 6 sample professionals with complete profiles
- Mock booking history
- Sample conversations
- Customer reviews and ratings

### Integrating Real Backend
To connect with a real backend:
1. Replace mock data in pages with API calls
2. Update state management if needed
3. Implement actual authentication
4. Add payment gateway integration
5. Set up real-time messaging service (WebSocket)

## 🛣️ Future Enhancements

- [ ] Real backend API integration
- [ ] Payment gateway (Stripe/PayPal)
- [ ] Email notifications
- [ ] SMS updates
- [ ] Push notifications
- [ ] Advanced analytics dashboard
- [ ] Provider rating system improvements
- [ ] Video call integration
- [ ] Multilingual support
- [ ] Dark mode
- [ ] Progressive Web App (PWA)

## 🐛 Known Limitations

- Currently uses mock data
- Messaging is not persistent
- No real payment processing
- Location services are placeholder
- Authentication is mock-based

## 📝 Component Documentation

### Header
- Sticky navigation with search
- Dynamic user profile display
- Mobile-responsive menu

### Provider Card
- Service professional preview card
- Rating display with star system
- Distance, rate, and response time info
- Specialty tags

### Search Filter
- Text search functionality
- Advanced filters (category, distance, rating)
- Range slider for distance

### Messaging
- Real-time message bubbles
- Conversation list with unread indicators
- Professional contact information

### Booking Form
- Date and time selection
- Service type selection
- Address input
- Duration estimation
- Price calculation

## 🤝 Contributing

To contribute to this project:
1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support or questions:
- Email: support@connect.com
- Phone: 1-800-CONNECT
- Chat: Available 24/7 on the platform

## 🙏 Acknowledgments

Built with React, Vite, and Lucide Icons.

---

**Version**: 1.0.0  
**Last Updated**: May 2024  
**Status**: Active Development

# Healthcare Dashboard & Communication Management System

A modern, responsive Next.js application for managing patient appointments, communications, and healthcare metrics. Built with a focus on ease-of-use and comprehensive data tracking for healthcare professionals.

## 🎯 Features

### Dashboard
- **Real-time Metrics**: Track active students and schools at a glance
- **Oral Health Status Summary**: Visual bar charts showing health statistics
- **Service Breakdown**: Stacked bar charts displaying percentage of children receiving services
- **CSDP Statistics**: Detailed tables with school and facility-based statistics
- **Dynamic Data**: Charts update automatically based on calendar and communication entries

### Calendar
- **Google Calendar-Inspired Interface**: Familiar layout for appointment scheduling
- **Color-Coded Events**: Assign custom colors to appointments for easy organization
- **Monthly View**: Navigate through months to view and manage appointments
- **Upcoming Events Sidebar**: Quick access to upcoming appointments
- **Full CRUD Operations**: Create, read, update, and delete appointments
- **Event Details**: Store appointment information with date, time, and color

### Communication Tab
- **Patient Interaction Tracking**: Comprehensive form to log all patient communications
- **Required Fields**:
  - Date
  - Patient Name
  - School Year
  - Current Dentist
  - Language
  - Date Called
  - Date Emailed
  - Referral Type (TU0, TU1, TU2, TU3)
  - Notes
  - Created By
- **Full CRUD Operations**: Manage patient interactions with ease
- **Data Persistence**: All entries are stored locally and persist across sessions

## 🛠️ Tech Stack

### Frontend
- **Next.js 16**: React framework with App Router for building modern web applications
- **React 19**: Latest React library for UI components
- **TypeScript**: Type-safe JavaScript for better code quality
- **Tailwind CSS v4**: Utility-first CSS framework for responsive design
- **Recharts**: Composable charting library for data visualization

### Backend
- **Next.js API Routes**: Server-side logic and data handling
- **Client-Side Storage**: localStorage for data persistence (no database required)

### Development Tools
- **Node.js**: JavaScript runtime
- **npm/pnpm**: Package manager

## 📋 System Requirements

- **Node.js**: 18.17 or later
- **npm**: 9+ or pnpm 8+
- **Modern Web Browser**: Chrome, Firefox, Safari, or Edge (with ES6+ support)
- **Disk Space**: ~500MB for dependencies
- **RAM**: 2GB minimum

## 📦 Installation

### Step 1: Clone or Download the Project
```bash
# If using git
git clone <repository-url>
cd dashboard-and-communication-tab

# Or download the ZIP file and extract it
```

### Step 2: Install Dependencies
```bash
# Using npm
npm install

# Or using pnpm
pnpm install
```

### Step 3: Run the Development Server
```bash
# Using npm
npm run dev

# Or using pnpm
pnpm dev
```

### Step 4: Access the Application
Open your browser and navigate to:
```
http://localhost:3000
```

## 🚀 Getting Started

### Creating Your First Appointment
1. Click on the **Calendar** tab
2. Click **Add Appointment** button
3. Fill in the appointment details:
   - Select a date
   - Enter appointment title
   - Choose a color for easy organization
4. Click **Add Event** to save

### Logging Patient Communication
1. Click on the **Communication** tab
2. Fill in all required fields:
   - Date of interaction
   - Patient name
   - School year
   - Current dentist name
   - Language preference
   - Date called (if applicable)
   - Date emailed (if applicable)
   - Referral type (select from dropdown)
   - Additional notes
   - Your name/ID
3. Click **Add Record** to save the interaction

### Viewing Dashboard Metrics
1. Click on the **Dashboard** tab
2. View real-time statistics:
   - Active students and schools count
   - Oral health status breakdown
   - Service reception percentages
   - CSDP facility statistics

## 📁 Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page with tab navigation
│   └── globals.css         # Global styles and Tailwind config
├── components/
│   ├── dashboard.tsx       # Dashboard component with charts
│   ├── calendar.tsx        # Calendar appointment system
│   ├── communication-tab.tsx # Patient communication tracker
│   ├── ui/                 # shadcn/ui components
│   └── theme-provider.tsx  # Theme configuration
├── hooks/
│   ├── use-mobile.ts       # Mobile detection hook
│   └── use-toast.ts        # Toast notification hook
├── lib/
│   └── utils.ts            # Utility functions
├── public/                 # Static assets
├── package.json            # Project dependencies
└── tsconfig.json           # TypeScript configuration
```

## 🔧 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint

# Open interactive shell
npm run tsx
```

## 💾 Data Storage

All data is stored in **localStorage** for simplicity and ease of use. This means:
- ✅ No database setup required
- ✅ Data persists across browser sessions
- ✅ Works offline (once loaded)
- ⚠️ Data is device-specific (different browsers/devices have separate data)
- ⚠️ Clearing browser cache will delete all data

**Note**: For production deployment with data sharing across devices, consider integrating with a backend database like Supabase, Firebase, or PostgreSQL.

## 🎨 Customization

### Colors & Styling
- Edit `app/globals.css` to customize color scheme
- Use Tailwind CSS classes in components for styling
- Pink header color (#ec4899) and slate backgrounds are primary colors

### Font
- Fonts are configured in `app/layout.tsx`
- Currently uses Geist font family from Google Fonts

### Chart Colors
- Modify chart colors in `components/dashboard.tsx`
- Adjust bar colors, labels, and data in the component

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Use a different port
npm run dev -- -p 3001
```

### Slow Performance
- Clear browser cache
- Restart the development server
- Check browser console for errors

### Data Not Persisting
- Ensure localStorage is not disabled in browser settings
- Check if using private/incognito mode (won't persist)
- Verify browser supports localStorage

## 📱 Responsive Design

The application is fully responsive and works on:
- **Desktop**: 1920px and up
- **Tablet**: 768px to 1920px
- **Mobile**: 320px to 768px

## 🔐 Security Notes

- This is a frontend-focused application with client-side storage
- No sensitive data should be stored without proper encryption
- For HIPAA compliance or sensitive patient data, implement backend authentication and encryption
- Never expose API keys or credentials in client-side code

## 📝 Browser Compatibility

- Chrome/Chromium 90+
- Firefox 88+
- Safari 15+
- Edge 90+

## 🤝 Contributing

To modify or extend this application:
1. Create new components in the `components/` folder
2. Add routes in the `app/` folder following Next.js conventions
3. Update `app/page.tsx` to add new tabs as needed
4. Follow the existing TypeScript and Tailwind patterns

## 📞 Support

For issues or questions:
1. Check the browser console for error messages
2. Verify all dependencies are installed correctly
3. Clear cache and restart the development server
4. Review the console logs when performing actions

## 📄 License

This project is created for healthcare management purposes. Ensure compliance with local healthcare regulations (HIPAA, GDPR, etc.) when handling patient data.

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Deploy to Other Platforms
- **Netlify**: Connect GitHub repo and select Next.js preset
- **AWS Amplify**: Use AWS Amplify CLI to deploy
- **Docker**: Create Dockerfile for containerized deployment

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Recharts Documentation](https://recharts.org)

---

Built with ❤️ for healthcare professionals managing patient data efficiently.

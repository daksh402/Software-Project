# MediCare - Health & Wellness Management App

A comprehensive health management application built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

### 1. **Authentication**
- User registration and login with email/password
- Secure session management with Supabase Auth
- Protected routes for authenticated users only

### 2. **Medicine Management**
- Add new medicines with dosage, frequency, and dates
- View all tracked medicines
- Delete medicines from your list
- Add notes and end dates for temporary medications

### 3. **Reminders**
- Set up medicine reminders at specific times
- Choose reminder frequency (Daily, Weekdays, etc.)
- Enable/disable reminders as needed
- Active status tracking

### 4. **Medicine History**
- Track when medicines were taken
- Filter history by date
- View dosage and notes for each entry
- Complete history of medication adherence

### 5. **User Settings**
- Manage profile information (name, age, emergency contact)
- Toggle notification preferences
- View and update account details

### 6. **BMI Calculator**
- Calculate Body Mass Index
- Get health category classification
- Color-coded results (Underweight, Normal, Overweight, Obese)
- Reference BMI categories

### 7. **AI Chatbot**
- Interactive conversation assistant
- Health-related queries support
- Real-time message responses
- Message history with timestamps

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Backend/Database**: Supabase
- **Icons**: Lucide React
- **Linting**: ESLint

## Project Structure

```
src/
├── components/
│   ├── Auth/
│   │   ├── Login.tsx
│   │   └── Register.tsx
│   ├── Medicines/
│   │   ├── Medicines.tsx
│   │   └── AddMedicineForm.tsx
│   ├── Reminders/
│   │   ├── Reminders.tsx
│   │   └── AddReminderForm.tsx
│   ├── History/
│   │   └── MedicineHistory.tsx
│   ├── Settings/
│   │   └── UserSettings.tsx
│   ├── AIChatbot.tsx
│   ├── BMICalculator.tsx
│   ├── Dashboard.tsx
│   └── App.tsx
├── contexts/
│   └── AuthContext.tsx
├── hooks/
│   └── useAuth.ts
├── lib/
│   └── supabase.ts
├── main.tsx
├── index.css
└── vite-env.d.ts
```

## Setup Instructions

### Prerequisites
- Node.js 16+ and npm
- Supabase account

### Installation

1. **Clone or Extract the Project**
```bash
tar -xzf project-clean.tar.gz
cd project
```

2. **Install Dependencies**
```bash
npm install
```

3. **Configure Environment Variables**
Create a `.env` file with your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Set Up Database**
- Log in to your Supabase project
- Go to SQL Editor
- Run the migration from `supabase/migrations/20251031101831_create_tables.sql`

5. **Run Development Server**
```bash
npm run dev
```
The app will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

Output will be in the `dist/` folder.

## Database Schema

### Tables
- **user_profiles** - User profile information
- **medicines** - Medicine records
- **reminders** - Medicine reminders
- **medicine_history** - History of taken medicines

All tables have Row Level Security (RLS) enabled to ensure users can only access their own data.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Security Features

- Row Level Security (RLS) policies on all database tables
- User authentication with Supabase
- End-to-end encrypted data access
- No data sharing between users
- Secure API communication

## Usage

1. **Register/Login**: Create an account or sign in
2. **Add Medicines**: Go to Medicines tab and add your medications
3. **Set Reminders**: Create reminders for your medicines
4. **Track History**: View your medicine-taking history
5. **Calculate BMI**: Use the BMI calculator to track health metrics
6. **Chat**: Get health information from the AI assistant
7. **Manage Settings**: Update your profile and preferences

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Contributing

This is a personal health management application. For improvements or bug reports, please document issues clearly.

## License

Private project - All rights reserved.

## Support

For issues related to Supabase, visit: https://supabase.com/docs
For React documentation: https://react.dev

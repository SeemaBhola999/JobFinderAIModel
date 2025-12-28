# Job Scout - AI Career Discovery

## 🎯 Overview
**Job Scout** is an intelligent, AI-powered career discovery platform that combines the reasoning capabilities of **Google Gemini 2.0 Flash** with real-time web data from **Google Search** and **Google Maps**. 

It searches across **5+ top hiring portals** simultaneously (LinkedIn, Indeed, Naukri, and more) to find active, relevant job postings. The application features a comprehensive table view, advanced filtering by tech stack, and rich data insights.

## 🚀 Key Features

### 1. Multi-Portal AI Search
- **One Search, Many Sources**: Simultaneously scouts jobs from:
  - LinkedIn Jobs
  - Indeed
  - Naukri.com
  - Cutshort
  - Internshala
  - Glassdoor
  - Wellfound (AngelList)
  - Instahyre
  - Foundit (Monster)
  - Company Career Pages
- **Smart Deduplication**: Automatically identifies and merges duplicate listings for the same role.
- **Relevance Ranking**: Prioritizes jobs based on role match, location, and freshness.

### 2. Intelligent Filters & Tech Stack
- **Technologies / Skills Filter**: Filter jobs by specific tech stacks (e.g., PHP, Node.js, Python, React).
- **Position & Location**: Targeted search for roles in specific cities or remote.
- **Job Attributes**: Filter by Full-time, Part-time, Contract, or Remote.
- **Company Preferences**: Filter by MNCs, Startups, Product-based, or Service-based companies.
- **Freshness**: Find jobs posted in the last 24 hours, week, or month.

### 3. Rich Data Table View
- **Sortable Columns**: Organize results by Company, Role, Location, Date, or Tech Stack.
- **Visual Insights**:
  - 🏷️ **Tech Stack Badges**: Quickly see required skills.
  - 🏢 **Company Badges**: Identify MNCs and Company Types.
  - 📍 **Google Maps**: Direct links to office locations.
  - 💼 **Job Type**: Color-coded badges for Remote/On-site.
- **Direct Actions**: "Apply" buttons taking you directly to the application page.
- **Contact Info**: Automatically extracts emails and phone numbers when available.

### 4. Grounded AI Intelligence
- **Google Search Grounding**: Ensures job listings are current and active.
- **Google Maps Grounding**: Verifies company existence and provides location context.
- **AI Parsing**: Converts unstructured job descriptions into structured JSON data.

## 🛠️ Technical Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS (Custom Design System)
- **AI Model**: Google Gemini 2.0 Flash (via Google GenAI SDK)
- **Tools**: Google Search Grounding, Google Maps Grounding

## 🔍 How It Works

1.  **User Input**: You define the Role, Location, Tech Stack, and Preferences.
2.  **AI Orchestration**: Gemini constructs targeted search queries for each major job portal (e.g., `site:linkedin.com/jobs "Backend Developer" "Node.js" "New York"`).
3.  **Data Retrieval**: The system fetches live search results using Google Search Grounding.
4.  **Processing**:
    *   Extracts job details (Title, Company, Link, Date).
    *   Standardizes data formats.
    *   Eliminates duplicates.
    *   Infers missing details (MNC status, Company Type) using AI knowledge.
    *   Verifies locations with Google Maps.
5.  **Presentation**: Results are displayed in an interactive, sortable table.

## 📊 Data Structure

The AI returns structured data for every job:

```typescript
interface JobPosting {
  companyName: string;
  role: string;
  technologies: string[]; // e.g., ["React", "TypeScript", "Node.js"]
  jobType: string;        // e.g., "Full-time", "Remote"
  companyType: 'product-based' | 'service-based';
  isMNC: boolean;
  postTime: string;       // e.g., "2 days ago"
  postedDate: string;     // ISO Date
  address: string;
  mapsUri?: string;       // Google Maps Link
  applyLink: string;      // Direct Application URL
  source: string;         // e.g., "LinkedIn", "Naukri"
  shortDescription: string;
  email?: string;
  contactNumber?: string;
}
```

## 🎨 UI & UX

- **Clean, Modern Interface**: Glassmorphism effects, smooth transitions, and a professional color palette.
- **Responsive**: Fully optimized for Desktop, Tablet, and Mobile.
- **Feedback**: Animated loading states and "Zero Results" guidance.
- **Source Transparency**: Visual indicator of which portals are being searched.

---

**Job Scout** - *Intelligent Recruiting. Powered by Gemini.*

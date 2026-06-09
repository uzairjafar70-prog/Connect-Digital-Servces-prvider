# 🏗️ Connect Platform - Component & Page Reference

## COMPONENTS OVERVIEW

### 1. Header Component
**File**: `src/components/Header.jsx`
**Purpose**: Main navigation and search interface

#### Props
```javascript
- isLoggedIn: boolean (whether user is logged in)
- setIsLoggedIn: function (to update login state)
- currentUser: object (user info)
```

#### Features
- Logo with icon
- Search bar with icon
- Navigation links (Home, Find Professionals)
- Dynamic user menu (shows when logged in)
- Messaging and Profile links
- Logout button
- Mobile hamburger menu
- Responsive collapse

#### Key Functionality
- Search query state management
- Menu toggle for mobile
- Conditional rendering based on login status
- Link navigation using React Router

---

### 2. Footer Component
**File**: `src/components/Footer.jsx`
**Purpose**: Footer with company info and links

#### Features
- About section
- Services section
- Company section
- Legal section
- Social links
- Copyright notice

#### Content Sections
- 5 main information sections
- Links organized by category
- Social media buttons
- Dark background styling

---

### 3. ProviderCard Component
**File**: `src/components/ProviderCard.jsx`
**Purpose**: Display professional information in card format

#### Props
```javascript
- provider: {
    id, name, profession, rating, reviews,
    distance, hourlyRate, responseTime,
    verified, image, specialties
  }
```

#### Features
- Professional image with overlay
- Verification badge
- Name and profession
- Star rating with review count
- Distance indicator
- Hourly rate
- Response time
- Specialty tags
- "View Profile" button with routing

#### Styling
- Hover effect with shadow and translate
- Card layout with image on top
- Badge positioned absolutely
- Responsive layout

---

### 4. SearchFilter Component
**File**: `src/components/SearchFilter.jsx`
**Purpose**: Search and filter functionality

#### Props
```javascript
- onSearch: function (called with search term)
- onFilter: function (called with filter object)
```

#### Features
- Search input with search icon
- Advanced filters button
- Category dropdown (8 options)
- Distance range slider (0-100 km)
- Minimum rating select (3.0 - 4.5+)
- Apply filters button
- Expandable advanced section

#### State Management
```javascript
- searchTerm: string
- selectedCategory: string
- maxDistance: number (0-100)
- minRating: number (0-4.5)
- showAdvanced: boolean
```

---

### 5. MessageBubble Component
**File**: `src/components/MessageBubble.jsx`
**Purpose**: Display individual chat messages

#### Props
```javascript
- message: {
    id, text, timestamp, isOwn
  }
- isOwn: boolean (whether message is from current user)
```

#### Features
- Conditional alignment (left for others, right for own)
- Different styling for own vs other messages
- Timestamp display
- Smooth animation on load
- Message text with proper wrapping

---

### 6. RatingStars Component
**File**: `src/components/RatingStars.jsx`
**Purpose**: Display and collect star ratings

#### Props
```javascript
- onRate: function (callback when rating changes)
- interactive: boolean (whether user can click to rate)
```

#### Features
- 5-star display
- Interactive mode with hover effects
- Display mode for existing ratings
- Smooth transitions
- Color changes based on selection

#### Usage
```javascript
// Display existing rating (non-interactive)
<RatingStars interactive={false} />

// Interactive rating collection
<RatingStars onRate={setRating} interactive={true} />
```

---

## PAGES OVERVIEW

### 1. Home Page
**File**: `src/pages/Home.jsx`
**Route**: `/`

#### Sections
1. **Hero Section**
   - Large heading and description
   - CTA button linking to /providers
   - Hero image placeholder

2. **Features Section**
   - 4 feature cards with icons
   - Feature descriptions
   - Hover effects

3. **Services Section**
   - 6 service categories (Plumbers, Electricians, etc.)
   - Service icons
   - Clickable cards

4. **Stats Section**
   - 4 key statistics
   - Background gradient
   - Large numbers

5. **Testimonials Section**
   - 3 customer testimonials
   - Ratings
   - Customer names

6. **CTA Section**
   - Final call to action
   - Links to providers page

#### Component Highlights
- Responsive grid layouts
- Gradient backgrounds
- Card hover animations
- Smooth scrolling

---

### 2. Providers Page
**File**: `src/pages/Providers.jsx`
**Route**: `/providers`

#### Features
- Header with title and description
- SearchFilter component integration
- Provider grid display
- Responsive card layout
- Loading state
- No results message
- Results counter

#### State Management
```javascript
- providers: array (all professionals)
- filteredProviders: array (filtered results)
- loading: boolean
```

#### Mock Data
- 6 professionals with full details
- Realistic ratings (4.5-4.9)
- Varied distances (1.8-5.2 km)
- Different specialties

#### Functions
```javascript
handleSearch(term) // Filter by name/profession
handleFilter(filters) // Apply category/distance/rating filters
```

---

### 3. Provider Detail Page
**File**: `src/pages/ProviderDetail.jsx`
**Route**: `/provider/:id`

#### Sections
1. **Hero Section**
   - Large professional image
   - Name and profession overlay
   - Verification badge

2. **Main Content**
   - About section
   - Experience & Stats (4 metrics)
   - Specialties
   - Certifications
   - Customer Reviews
   - Review submission form

3. **Sidebar**
   - Sticky booking card
   - Hourly rate display
   - Contact information
   - Availability
   - Action buttons (Book, Message)
   - Trust indicators

#### Components
- RatingStars for review rating
- MessageBubble-like review display

#### State
```javascript
- rating: number (for new review)
- review: string (review text)
```

#### Features
- Sticky sidebar (desktop)
- Review submission with validation
- Interactive star rating
- Trust indicators section

---

### 4. Booking Page
**File**: `src/pages/Booking.jsx`
**Route**: `/booking/:providerId`

#### Form Sections
1. **Service Details**
   - Date picker
   - Time slot select (14 options)
   - Duration select (30min - 8hr)
   - Service type select (5 types)
   - Location address input
   - Description textarea

2. **Your Information**
   - Full name input
   - Phone number input
   - Email address input

#### Features
- Real-time price calculation
- Estimated total display
- Form validation feedback
- Success confirmation message
- Security information display

#### State Management
```javascript
- formData: {
    date, time, duration, address,
    serviceType, description,
    name, phone, email
  }
- submitted: boolean
```

#### Price Calculation
```javascript
estimatedCost = duration * 85 // $85/hour
```

---

### 5. Messaging Page
**File**: `src/pages/Messaging.jsx`
**Route**: `/messaging`

#### Features
- Login requirement check
- Conversations list (left sidebar)
- Message thread (main area)
- Search conversations
- Unread badge indicators

#### Left Panel
- Conversations list
- Search input
- Avatar display
- Last message preview
- Unread counts

#### Main Panel
- Professional info header
- Message history
- Message input form
- Send/attachment buttons

#### State
```javascript
- selectedConversation: number (index)
- messageText: string (current input)
- conversations: array (3 sample conversations)
```

#### Conversations Structure
```javascript
{
  id, name, profession, avatar,
  lastMessage, unread,
  messages: [{id, text, isOwn, timestamp}]
}
```

---

### 6. Profile Page
**File**: `src/pages/Profile.jsx`
**Route**: `/profile`

#### Two Modes

##### Mode 1: Login/Sign Up (Not Logged In)
- Auth box with tabs (Sign In / Sign Up)
- Email and password fields
- Name field (Sign Up only)
- Phone and address (Sign Up only)
- Social auth buttons
- Password visibility toggle

##### Mode 2: User Profile (Logged In)
- Profile header with avatar
- User name and join date
- Verification badge

**Sections:**
1. **Personal Information**
   - Email, Phone, Address
   - With icons

2. **Usage Statistics**
   - Total bookings
   - Total spent
   - Reviews count
   - Average rating

3. **Recent Bookings**
   - Booking list
   - Status badges

4. **Privacy Settings**
   - Toggle checkboxes
   - 4 privacy options

5. **Logout Button**

#### State Management
```javascript
- isLoginMode: boolean
- showPassword: boolean
- showConfirmPassword: boolean
- formData: {...user info}
- userProfile: {...profile data}
```

#### Features
- Form validation
- Success alerts
- Password matching check
- Social auth buttons
- Privacy controls

---

## MAIN APP COMPONENT

**File**: `src/App.jsx`

### Structure
- Uses React Router for navigation
- Central state for authentication
- Routes all pages
- Wraps with Header and Footer

### Routes
```javascript
/ → Home
/providers → Providers
/provider/:id → ProviderDetail
/booking/:providerId → Booking
/messaging → Messaging
/profile → Profile
```

### Props Flow
```
App
├── Header (isLoggedIn, setIsLoggedIn, currentUser)
├── Routes
│   ├── Home
│   ├── Providers
│   ├── ProviderDetail
│   ├── Booking
│   ├── Messaging (isLoggedIn)
│   └── Profile (setCurrentUser, currentUser)
└── Footer
```

---

## STYLING FILES

### Global Styles
- **App.css** - Global variables, animations, utility classes
- **index.css** - Base styles, body styling

### Component Styles
- **Header.css** - Navigation styling
- **Footer.css** - Footer layout
- **ProviderCard.css** - Card component
- **SearchFilter.css** - Search interface
- **MessageBubble.css** - Chat messages
- **RatingStars.css** - Rating display

### Page Styles
- **Home.css** - Landing page layouts
- **Providers.css** - Directory page
- **ProviderDetail.css** - Profile page
- **Booking.css** - Booking form
- **Messaging.css** - Chat interface
- **Profile.css** - Profile and auth pages

### CSS Features
- CSS Variables for consistency
- Responsive grid system
- Mobile-first design
- Smooth animations
- Shadow depths
- Color palette

---

## DATA STRUCTURES

### Professional Object
```javascript
{
  id: number,
  name: string,
  profession: string,
  rating: number (1-5),
  reviews: number,
  distance: number (km),
  hourlyRate: number ($),
  responseTime: string,
  verified: boolean,
  image: string (URL),
  specialties: string[],
  bio: string,
  phone: string,
  availability: string,
  email: string,
  yearsExperience: number,
  completedJobs: number,
  responseRate: number (%),
  certificates: string[]
}
```

### Message Object
```javascript
{
  id: number,
  text: string,
  isOwn: boolean,
  timestamp: Date
}
```

### User Object
```javascript
{
  name: string,
  email: string,
  phone: string,
  address: string,
  joinDate: string,
  bookings: number,
  spent: number,
  verified: boolean
}
```

---

## ROUTING PATTERNS

### Link Navigation
```javascript
import { Link } from 'react-router-dom'

// Internal links
<Link to="/providers">Find Professionals</Link>
<Link to={`/provider/${provider.id}`}>View Profile</Link>
<Link to={`/booking/${providerId}`}>Book Service</Link>
```

### Parameter Extraction
```javascript
import { useParams } from 'react-router-dom'

const { id } = useParams() // /provider/:id
const { providerId } = useParams() // /booking/:providerId
```

---

## HOOKS & STATE PATTERNS

### useState Examples
```javascript
const [isLoggedIn, setIsLoggedIn] = useState(false)
const [providers, setProviders] = useState([])
const [rating, setRating] = useState(0)
```

### useEffect for Initialization
```javascript
useEffect(() => {
  setProviders(mockProviders)
  setFilteredProviders(mockProviders)
  setLoading(false)
}, [])
```

---

## EVENT HANDLING PATTERNS

### Form Submission
```javascript
const handleSubmit = (e) => {
  e.preventDefault()
  // Validate and process
}
```

### Search and Filter
```javascript
const handleSearch = (searchTerm) => {
  // Filter logic
}

const handleFilter = (filters) => {
  // Apply filters
}
```

### State Updates
```javascript
const handleChange = (e) => {
  const { name, value } = e.target
  setFormData(prev => ({
    ...prev,
    [name]: value
  }))
}
```

---

## ACCESSIBILITY FEATURES

- ✅ Semantic HTML elements
- ✅ Form labels with proper association
- ✅ ARIA attributes where needed
- ✅ Keyboard navigation support
- ✅ High contrast colors (WCAG AA)
- ✅ Focus indicators
- ✅ Alt text for images (ready for)
- ✅ Proper heading hierarchy

---

## PERFORMANCE CONSIDERATIONS

- ✅ Component-based architecture
- ✅ Efficient state management
- ✅ No unnecessary re-renders
- ✅ CSS Variables for fast theme changes
- ✅ Optimized animations
- ✅ Lazy-loadable with Router
- ✅ Minifiable CSS
- ✅ No unused dependencies

---

## EXTENDING THE APPLICATION

### Adding a New Page
1. Create file in `src/pages/NewPage.jsx`
2. Import and add route in `App.jsx`
3. Create corresponding CSS file
4. Add navigation link in Header

### Adding a New Component
1. Create file in `src/components/NewComponent.jsx`
2. Define props interface
3. Create CSS in `src/styles/NewComponent.css`
4. Import and use in pages

### Adding New Professional
- Edit mock data array in `Providers.jsx`
- Follow Professional data structure

---

## DEBUGGING TIPS

### Check Browser Console
- Look for React errors
- Check for missing dependencies
- Verify CSS is loading

### Use React DevTools
- Inspect component hierarchy
- Check props and state
- Monitor re-renders

### Use CSS DevTools
- Inspect element styles
- Check layout issues
- Verify responsive breakpoints

---

**This reference covers all components and pages in the Connect platform.**  
**For additional help, check the inline code comments and JSDoc style documentation.**

---

**Version**: 1.0.0  
**Last Updated**: May 2024  
**Status**: Production Ready

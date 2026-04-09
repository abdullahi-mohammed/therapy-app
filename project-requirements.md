AI Powered Therapy & Mental Wellness Web Application
(Final Year Project Proposal)

1. Overview
   Mental health challenges such as stress, anxiety, and emotional burnout are increasingly common, particularly among students and young adults. Despite this growing need, access to professional mental health support is often limited due to factors such as high cost, social stigma, and shortage of trained professionals.
   This project proposes the development of a web based AI powered therapy and mental wellness application that provides users with a private, accessible, and self guided platform to express thoughts, track emotional well being, and receive supportive feedback. The application focuses on emotional awareness and mental wellness support rather than clinical diagnosis or treatment.
   The system leverages artificial intelligence technologies to simulate conversational therapy through empathetic dialogue and emotional analysis. User data, preferences, and interaction history are stored using browser local storage, eliminating the need for a full backend authentication system while still enabling personalization and session persistence.
   Motivation:
   To design and implement a practical, AI driven mental wellness web application that demonstrates real world frontend development, AI integration, system design, and user experience skills within an academic project scope.
2. Target Audience
   The application is designed for:
   • Students experiencing Academic Stress
   • Young adults dealing with anxiety or emotional challenges
   • Individuals seeking low cost or self guided mental wellness support
   • Users who prefer anonymous, private mental health tools
   • Individuals interested in mood tracking and emotional self reflection
3. Major Functions (Core Features)
4. User Profile Management (Client Side)
   Instead of a traditional authentication system, the application uses browser local storage to manage user profiles and session data. This allows users to:
   • Create a basic local profile (e.g., nickname or alias)
   • Maintain session continuity across visits
   • Store personalized data such as moods, chat history, and journal entries
5. AI Therapy Chat Interface
   Users can interact with an AI chatbot designed to provide:
   • Supportive and empathetic conversational responses
   • Reflective listening and emotional acknowledgment
   • Non clinical mental wellness guidance
6. Mood Tracking System
   Users can log their daily emotional state through:
   • Simple mood selections (e.g., emojis or rating scales)
   • AI assisted mood detection through chat input analysis
7. Emotion Detection
   The system analyzes user text input to identify emotional tones such as:
   • Happy
   • Sad
   • Anxious
   • Stressed
   • Neutral
   This data is used to identify mood patterns over time.
8. Personal Journal
   The application provides a private journaling feature where users can:
   • Write reflective journal entries
   • View historical journal logs
   • Store entries securely in local storage
9. Weekly Mental Health Reports
   Automatically generated summaries provide insights such as:
   • Weekly mood trends
   • Emotional patterns
   • Frequency of negative or positive emotions
10. Resource Recommendation System
    Based on detected emotional states, the system recommends:
    • Self care tips
    • Mental wellness articles
    • Relaxation and mindfulness exercises
11. Notification & Reminder System
    Client side notifications remind users to:
    • Log their mood
    • Write journal entries
    • Check in with the AI chat
12. Dashboard & Analytics
    A visual dashboard displays:
    • Mood charts and emotional trends
    • Activity summaries
    • Wellness insights using graphs and icons
13. Wireframes (Descriptions)
    Desktop Views
14. Landing Page
    • Introductory hero section
    • Key feature highlights
    • “Start Session” call to action button
15. Dashboard
    • Weekly mood tracking chart
    • Quick access buttons (Chat, Journal, Log Mood)
16. Chat Interface
    • Sidebar for chat history
    • Main AI conversation window
17. Journal Page
    • Text editor for journaling
    • Saved entry history
    Mobile Views
    • Bottom navigation (Home, Chat, Journal, Profile)
    • Chat interface optimized for touch input
    • Emoji based mood selection buttons
18. External APIs and Data Handling
    APIs Used
    • OpenAI API
    o Conversational AI responses
    o Personalized emotional feedback
    • MeaningCloud (or similar NLP service)
    o Sentiment analysis
    o Emotion classification
    Data Storage (Client Side / Local Storage)
    The following data is stored locally in the browser:
    • User profile information (alias/session ID)
    • Chat history
    • Mood logs
    • Journal entries
    • Emotion analysis results
19. Module List
    • User Profile & Session Module (Local Storage)
    • AI Chat Module
    • Mood Tracking Module
    • Emotion Analysis Module
    • Journal Module
    • Dashboard & Analytics Module
    • Notification Module
    • API Integration Module
20. Graphic Identity
    Color Scheme
    • Primary: #4F46E5 (Indigo – calm and trust)
    • Secondary: #10B981 (Green – wellness)
    • Background: #F9FAFB (Light gray)
    • Accent: #F59E0B (Soft highlight)
    Typography
    • Headings: Poppins (modern, clean)
    • Body Text: Inter (high readability)
    UI Style
    • Minimalistic design
    • Soft shadows
    • Rounded corners
    • Calm, non clinical appearance
    App Icon Idea:
    Speech bubble combined with a heart symbol, representing communication and care.
21. Project Timeline (Weeks 5–7)
    Week 5
    • Project setup (React frontend)
    • UI layout and navigation
    • Local storage session handling
    Deliverables:
    • Working UI
    • Persistent local session
    Week 6
    • AI chat integration
    • Mood tracking feature
    • Journal system implementation
    Deliverables:
    • Functional AI chatbot
    • Mood logging and journal storage
    Week 7
    • Dashboard analytics
    • Emotion detection integration
    • Testing and deployment
    Deliverables:
    • Completed web application
    • Final testing and deployment link
22. Project Planning (Trello)
    A Trello board will be created with the following lists:
    Lists:
    • Backlog
    • To Do
    • In Progress
    • Testing
    • Completed
    Sample Tasks:
    • Setup React project
    • Build UI components
    • Integrate AI API
    • Implement local storage handling
    • Develop dashboard charts
    • Deploy application
    👉 Trello link will be added upon creation.
23. Challenges & Limitations
24. AI Response Quality
    Ensuring supportive and appropriate responses without giving misleading advice.
25. Client Side Data Privacy
    Managing sensitive emotional data within browser storage.
26. API Usage Limits
    Efficient use of AI APIs within cost and request limits.
27. UI/UX for Emotional Context
    Designing interfaces that are calm, supportive, and non overwhelming.
28. Scope Management
    Focusing on core mental wellness features without overengineering.
    Ethical Consideration
    This application does not replace professional mental health services. It is intended solely as a support and self reflection tool. Users are encouraged to seek professional help for severe mental health concerns.

<p align="center">
  <img src="https://images.unsplash.com/photo-1729345100084-5f5d6a45f949?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzYWFzJTIwZGFzaGJvYXJkfGVufDB8fHx8MTcyOTI1NTg5N3ww&ixlib=rb-4.1.0&q=80&w=1080" alt="Chatmatic Pro Dashboard" width="700">
</p>
<h1 align="center">Chatmatic Pro - Landing Page & User Portal</h1>

This repository contains the source code for the Chatmatic Pro project, a modern, responsive, and bilingual (English & Bengali) web application. It currently serves as the primary landing page and initial user portal for the upcoming SaaS platform. The application is built using a modern tech stack including Next.js, Firebase, and Genkit for AI features.

---

## ✅ Current Features

The application is more than just a static landing page. It's a functional web app with the following features:

1.  **Modern, Bilingual Landing Page**: A fully responsive and aesthetically pleasing landing page available in both Bengali and English, showcasing all key aspects of the product.
2.  **Secure User Authentication**: Seamless and secure user sign-in/sign-out functionality using Google, powered by **Firebase Authentication**.
3.  **Firestore-Powered Contact Form**: An authenticated-only contact form that securely saves user messages directly to a **Firestore** database.
4.  **"My Submissions" User Portal**: A private, real-time page where authenticated users can view and track their own past submissions. The security is enforced by granular **Firestore Security Rules**.
5.  **AI-Powered Demo**: A "Smart Reply" section that uses **Google's Generative AI via Genkit** to demonstrate how AI can generate human-sounding replies to customer queries.
6.  **Advanced UI/UX**:
    *   **Light/Dark Mode**: A theme toggle for user-preferred viewing experience.
    *   **Smooth Animations**: Subtle animations and micro-interactions on buttons and components.
    *   **Auto-playing Carousel**: An engaging testimonial section that auto-plays.
7.  **Performance & SEO Optimized**:
    *   **Image Optimization**: Uses `next/image` with `priority` and lazy loading for faster page loads and better Core Web Vitals.
    *   **Social & SEO Metadata**: Includes Open Graph and Twitter card metadata for rich previews when shared on social media.

---

## 🛠️ Tech Stack
<p align="center">
  <a href="https://nextjs.org/" target="_blank">
    <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js">
  </a>
  <a href="https://react.dev/" target="_blank">
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  </a>
  <a href="https://www.typescriptlang.org/" target="_blank">
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  </a>
  <a href="https://firebase.google.com/" target="_blank">
    <img src="https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase">
  </a>
  <a href="https://tailwindcss.com/" target="_blank">
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
  </a>
   <a href="https://ui.shadcn.com/" target="_blank">
    <img src="https://img.shields.io/badge/ShadCN%2fUI-000000?style=for-the-badge&logo=shadcn-ui&logoColor=white" alt="ShadCN/UI">
  </a>
   <a href="https://firebase.google.com/docs/genkit" target="_blank">
    <img src="https://img.shields.io/badge/Genkit-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Genkit">
  </a>
</p>

*   **Framework**: [Next.js](https://nextjs.org/) (App Router)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Backend & Database**: [Firebase](https://firebase.google.com/) (Authentication, Firestore)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components**: [ShadCN/UI](https://ui.shadcn.com/)
*   **Generative AI**: [Genkit (Google AI)](https://firebase.google.com/docs/genkit)
*   **Form Management**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js (v18 or newer)
*   NPM

### Installation

1.  Clone the repository:
    ```sh
    git clone <your-repository-url>
    ```
2.  Navigate to the project directory and install NPM packages:
    ```sh
    npm install
    ```
3.  Ensure you have a Firebase project set up. The Firebase configuration is located in `src/firebase/config.ts`. For a production setup, it's recommended to move these to environment variables.

### Running the Development Server

Execute the following command to start the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) in your browser to see the application.

---

## 🔮 Future Roadmap

This application provides a robust foundation for the complete **Chatmatic Pro** SaaS platform. The next logical steps are:

1.  **Full Admin Dashboard**:
    *   Create a secure admin panel to view, filter, and manage all user submissions in real-time.
    *   Implement role-based access control (e.g., 'admin', 'user') to protect data.
2.  **Real-time Admin Notifications**:
    *   Use **Firebase Cloud Functions** to send automated email or push notifications to admins upon new form submissions.
3.  **Core SaaS Product Development**:
    *   **Visual Chat Flow Builder**: A no-code, drag-and-drop interface for customers to build their own chatbots.
    *   **Facebook & Instagram API Integration**: Connect the generated bots to live social media accounts.
    *   **Advanced Analytics Dashboard**: Provide customers with insights into their bot's performance, user engagement, and sales metrics.
4.  **Subscription & Billing**:
    *   Integrate a payment provider like Stripe to manage customer subscriptions for different pricing plans.

# New Scenaric Travels - Travel Agency Website

A modern, premium travel agency website built with Next.js and Tailwind CSS.

## Features

- 🎨 Modern, premium design with travel theme
- 📱 Fully responsive across all devices
- 🔒 Sticky navbar with smooth scrolling
- 📧 Contact form with EmailJS integration
- 🌍 SEO optimized with metadata
- ⚡ Fast performance with Next.js
- 🎯 All required pages and legal documents

## Pages

- **Home** - Hero section with services overview
- **About Us** - Company information and values
- **Domestic Tours** - Domestic tour packages
- **International Tours** - International tour packages
- **Transport Services** - Airport transfers and transport solutions
- **Corporate Travel** - Business travel solutions
- **Car Rental** - Vehicle rental services
- **Contact** - Contact form and information
- **Privacy Policy** - Privacy policy document
- **Terms & Conditions** - Terms and conditions
- **Refund & Cancellation Policy** - Cancellation and refund policy
- **FAQs** - Frequently asked questions

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Set up EmailJS (for contact form):
   - Sign up at [EmailJS](https://www.emailjs.com/)
   - Create a service and template
   - Update the EmailJS credentials in `app/contact/page.tsx`:
     - Replace `YOUR_PUBLIC_KEY` with your EmailJS public key
     - Replace `YOUR_SERVICE_ID` with your EmailJS service ID
     - Replace `YOUR_TEMPLATE_ID` with your EmailJS template ID

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## EmailJS Setup

1. Go to [EmailJS](https://www.emailjs.com/) and create an account
2. Create an Email Service (Gmail, Outlook, etc.)
3. Create an Email Template with these variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{phone}}`
   - `{{subject}}`
   - `{{message}}`
4. Get your Public Key from Account settings
5. Update the credentials in `app/contact/page.tsx`

## Customization

### Update Contact Information

Edit contact details in:
- `components/Footer.tsx`
- `app/contact/page.tsx`

### Update Company Information

Edit company details in:
- `app/about/page.tsx`
- `app/layout.tsx` (metadata)

### Styling

The website uses Tailwind CSS. Customize colors in `tailwind.config.js`:
- Primary colors: Gold theme
- Customize in the `colors` section

## Build for Production

```bash
npm run build
# or
yarn build
```

## Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy!

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **EmailJS** - Contact form emails
- **React Icons** - Icon library

## License

This project is proprietary and confidential.

## Support

For support, email support@newscenarictravels.in or contact us through the website at https://newscenarictravels.in.


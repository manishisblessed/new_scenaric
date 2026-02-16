# Quick Setup Guide

## 1. Install Dependencies

```bash
npm install
```

## 2. Set Up EmailJS

1. Go to https://www.emailjs.com/ and sign up
2. Create an Email Service (Gmail, Outlook, etc.)
3. Create an Email Template with variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{phone}}`
   - `{{subject}}`
   - `{{message}}`
4. Get your Public Key from Account settings
5. Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key_here
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id_here
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id_here
```

Or update directly in `app/contact/page.tsx` if you prefer.

## 3. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## 4. Customize

- Update contact information in `components/Footer.tsx` and `app/contact/page.tsx`
- Update company information in `app/about/page.tsx`
- Customize colors in `tailwind.config.js`
- Update tour packages and services in respective page files

## 5. Build for Production

```bash
npm run build
npm start
```

## Notes

- Logo is already in the `public/` folder
- All pages are SEO optimized with metadata
- Website is fully responsive
- Navbar is sticky and includes dropdown menus
- Footer includes all legal links


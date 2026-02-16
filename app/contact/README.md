# EmailJS Setup Instructions

To enable the contact form, you need to set up EmailJS:

1. **Sign up for EmailJS**
   - Go to https://www.emailjs.com/
   - Create a free account

2. **Create an Email Service**
   - Go to "Email Services" in the dashboard
   - Add a new service (Gmail, Outlook, etc.)
   - Follow the setup instructions for your email provider
   - Note your Service ID

3. **Create an Email Template**
   - Go to "Email Templates"
   - Create a new template
   - Use these variables in your template:
     ```
     From: {{from_name}} <{{from_email}}>
     Phone: {{phone}}
     Subject: {{subject}}
     
     Message:
     {{message}}
     ```
   - Note your Template ID

4. **Get Your Public Key**
   - Go to "Account" > "General"
   - Copy your Public Key

5. **Update the Code**
   - Open `app/contact/page.tsx`
   - Replace `YOUR_PUBLIC_KEY` with your actual public key (in the useEffect)
   - Replace `YOUR_SERVICE_ID` with your service ID
   - Replace `YOUR_TEMPLATE_ID` with your template ID

The contact form will now send emails when submitted!


# Setting Up Web3Forms for Contact Form

The contact form uses Web3Forms to handle form submissions without needing a backend server.

## Steps to Set Up:

1. **Get Your Free Access Key:**
   - Go to [https://web3forms.com](https://web3forms.com)
   - Enter your email address where you want to receive form submissions
   - Click "Create Access Key"
   - Copy your access key

2. **Add Access Key to Your Project:**

   ### For Local Development:
   - Open `.env.local` file in the project root
   - Replace `YOUR_ACCESS_KEY_HERE` with your actual access key:
     ```
     NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-actual-access-key-here
     ```

   ### For Vercel Deployment:
   - Go to your Vercel project dashboard
   - Navigate to Settings → Environment Variables
   - Add a new variable:
     - Name: `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`
     - Value: Your Web3Forms access key
     - Environment: Production (and Preview/Development if needed)
   - Click "Save"
   - Redeploy your application

3. **Test the Form:**
   - Fill out and submit the contact form
   - Check your email for the submission
   - Form submissions will be sent to the email you used to create the access key

## Features Included:

- ✅ Form validation
- ✅ Loading states
- ✅ Success/error messages
- ✅ Spam protection (honeypot field)
- ✅ Auto-reset after successful submission
- ✅ Responsive design

## Customization:

You can customize the email template and settings in your Web3Forms dashboard:
- Custom email subjects
- Reply-to addresses
- Webhook integrations
- Custom redirect URLs
- And more...

## Support:

For Web3Forms documentation and support, visit: https://docs.web3forms.com
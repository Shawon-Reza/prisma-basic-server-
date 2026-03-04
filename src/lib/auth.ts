import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import nodemailer from "nodemailer";

// ============================ Node Mailer Configuration for Email Verification ===========================\\
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // Use true for port 465, false for port 587
    auth: {
        user: "shawon.reza.dev@gmail.com",
        pass: "kkch izde rlvv igik",
    },
});

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql", // or "mysql", "postgresql", ...etc
    }),



    // ====================== Customize the authentication providers you want to use ===========================\\
    user: {
        additionalFields: {
            role: {
                type: "string",
                defaultValue: "USER",
                required: false
            },
            phone: {
                type: "string",
                required: false,
                defaultValue: null
            }
        }
    },

    emailAndPassword: {
        enabled: true,
        verifyEmail: true,
        autoSignIn: false,
        requireEmailVerification: true
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
    },
    emailVerification: {
        sendOnSignUp: true,
        enabled: true,
        autoSignInAfterVerification: true,
        sendVerificationEmail: async ({ user, url, token }, request) => {
            console.log("Email Verification......");
            console.log("Sign Up user Info: ", user, url, token);
            const info = await transporter.sendMail({
                from: '"PrismaPractice" <prisma@prismapractice.com>',
                to: user.email,
                subject: "Verifications for your account",
                text: `Please verify your email by clicking on the following link: ${url}`, // Plain-text version of the message
                html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Verify Your Email</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f6f8; font-family: Arial, sans-serif;">
  
  <table align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:40px auto; background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.05);">
    
    <!-- Header -->
    <tr>
      <td style="background:#4f46e5; padding:20px; text-align:center;">
        <h1 style="color:#ffffff; margin:0; font-size:22px;">
          Welcome to Your App 🚀
        </h1>
      </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="padding:30px; color:#333333;">
        <h2 style="margin-top:0;">Verify Your Email Address</h2>
        
        <p style="font-size:15px; line-height:1.6;">
          Thank you for signing up! Please confirm your email address by clicking the button below.
        </p>

        <!-- Button -->
        <div style="text-align:center; margin:30px 0;">
          <a href="${url}" 
             style="background:#4f46e5; color:#ffffff; padding:12px 24px; 
                    text-decoration:none; border-radius:6px; font-size:15px; 
                    display:inline-block;">
            Verify Email
          </a>
        </div>

        <p style="font-size:13px; color:#777;">
          If you did not create this account, you can safely ignore this email.
        </p>

        <p style="font-size:12px; color:#999; margin-top:30px;">
          Or copy and paste this link into your browser:
          <br/>
          <a href="${url}" style="color:#4f46e5; word-break:break-all;">
            ${url}
          </a>
        </p>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background:#f9fafb; padding:15px; text-align:center; font-size:12px; color:#999;">
        © ${new Date().getFullYear()} Your Company. All rights reserved.
      </td>
    </tr>

  </table>

</body>
</html>
`, // HTML version of the message
            });
            console.log("Message sent:", info.messageId);

        },
    },
});
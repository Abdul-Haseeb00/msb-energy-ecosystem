import sendEmail from "../config/emailConfig.js"

export const sendOtpEmail = async (email, otp) => {
	await sendEmail({
		to: email,
		subject: "Verify your email – OTP Code",
		html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto;">
        <h2>Email Verification</h2>
        <p>Use the OTP below to verify your email address. It expires in <strong>10 minutes</strong>.</p>
        <div style="
          font-size: 36px;
          font-weight: bold;
          letter-spacing: 12px;
          text-align: center;
          padding: 24px;
          background: #f4f4f4;
          border-radius: 8px;
          margin: 24px 0;
        ">
          ${otp}
        </div>
        <p style="color: #888; font-size: 13px;">
          If you didn't request this, you can safely ignore this email.
        </p>
      </div>
    `,
	})
}

export const sendResetPasswordEmail = async (email, resetLink) => {
	await sendEmail({
		to: email,
		subject: "Reset your password",
		html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto;">
        <h2>Password Reset Request</h2>
        <p>Click the button below to reset your password. This link expires in <strong>15 minutes</strong>.</p>
        <div style="text-align: center; margin: 32px 0;">
          <a href="${resetLink}" style="
            background-color: #000;
            color: #fff;
            padding: 14px 28px;
            text-decoration: none;
            border-radius: 6px;
            font-size: 15px;
            display: inline-block;
          ">
            Reset Password
          </a>
        </div>
        <p style="color: #888; font-size: 13px;">
          If you didn't request a password reset, ignore this email. Your password won't change.
        </p>
        <p style="color: #bbb; font-size: 12px;">
          Or copy this link: ${resetLink}
        </p>
      </div>
    `,
	})
}

export const sendWelcomeEmail = async (email, fullName) => {
	await sendEmail({
		to: email,
		subject: `Welcome to ${process.env.APP_NAME}!`,
		html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto;">
        <h2>Welcome, ${fullName}! 🎉</h2>
        <p>Your email has been verified and your account is ready to use.</p>
        <div style="text-align: center; margin: 32px 0;">
          <a href="${process.env.CLIENT_URL}/login" style="
            background-color: #000;
            color: #fff;
            padding: 14px 28px;
            text-decoration: none;
            border-radius: 6px;
            font-size: 15px;
            display: inline-block;
          ">
            Go to Dashboard
          </a>
        </div>
      </div>
    `,
	})
}

export const sendPasswordChangedEmail = async (email) => {
	await sendEmail({
		to: email,
		subject: "Your password has been changed",
		html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto;">
        <h2>Password Changed</h2>
        <p>Your password was successfully updated.</p>
        <p>
          If you didn't make this change, 
          <a href="${process.env.CLIENT_URL}/forgot-password">reset your password immediately</a>.
        </p>
      </div>
    `,
	})
}

// ─── ADMIN OTP EMAIL ────────────────────────────────────────────────────
export const sendAdminOtpEmail = async (email, otp) => {
	await sendEmail({
		to: email,
		subject: "Admin Login – Secure OTP Code",
		html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto;">
        <h2>🔐 Admin Login Verification</h2>
        <p>A login attempt was made for your admin account.</p>
        <p>Enter the 6-digit code below to complete your login. This code expires in <strong>10 minutes</strong>.</p>
        <div style="
          font-size: 36px;
          font-weight: bold;
          letter-spacing: 12px;
          text-align: center;
          padding: 24px;
          background: #f4f4f4;
          border-radius: 8px;
          margin: 24px 0;
        ">
          ${otp}
        </div>
        <p style="color: #888; font-size: 13px;">
          If you did not request this login, please secure your account immediately.
        </p>
        <p style="color: #bbb; font-size: 12px;">
          This code will expire at: ${new Date(Date.now() + 10 * 60 * 1000).toLocaleString()}
        </p>
      </div>
    `,
	})
}
import User from '../../models/User.js';
import bcrypt from 'bcryptjs';

// ─── PASSWORD CHANGE ─────────────────────────────────────────
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Current password is incorrect' });

    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();

    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ─── PRIMARY EMAIL ──────────────────────────────────────────
export const updatePrimaryEmail = async (req, res) => {
  try {
    const { newEmail, password } = req.body;
    const user = await User.findById(req.user._id).select('+password');
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Incorrect password' });

    const existing = await User.findOne({ email: newEmail });
    if (existing) return res.status(409).json({ message: 'Email already in use' });

    user.email = newEmail;
    user.isVerified = false; // require re‑verification
    // send verification OTP (optional)
    await user.save();
    res.json({ message: 'Primary email updated. Please verify your new email.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── RECOVERY EMAIL ─────────────────────────────────────────
export const addRecoveryEmail = async (req, res) => {
  try {
    const { recoveryEmail } = req.body;
    const user = await User.findById(req.user._id);
    if (user.recoveryEmail === recoveryEmail) return res.status(400).json({ message: 'Already set' });
    user.recoveryEmail = recoveryEmail;
    await user.save();
    res.json({ message: 'Recovery email added' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const removeRecoveryEmail = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.recoveryEmail = null;
    await user.save();
    res.json({ message: 'Recovery email removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── EMAIL NOTIFICATION PREFERENCES ─────────────────────────
export const updateNotificationPrefs = async (req, res) => {
  try {
    const { loginAlerts, passwordChangeAlerts, securityUpdates } = req.body;
    const user = await User.findById(req.user._id);
    if (!user.notificationPrefs) user.notificationPrefs = {};
    user.notificationPrefs.loginAlerts = loginAlerts ?? true;
    user.notificationPrefs.passwordChangeAlerts = passwordChangeAlerts ?? true;
    user.notificationPrefs.securityUpdates = securityUpdates ?? true;
    await user.save();
    res.json({ message: 'Preferences updated', prefs: user.notificationPrefs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const deleteAccount = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.user._id);
    res.json({ message: 'Account permanently deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
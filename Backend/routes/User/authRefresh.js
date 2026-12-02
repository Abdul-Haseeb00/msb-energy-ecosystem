import jwt from 'jsonwebtoken';
import User from '../../models/User.js';
import { generateTokens } from '../../Helper/jwtConfig.js';

router.post('/refresh', async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) return res.status(401).json({ message: 'No refresh token' });

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded._id);
    if (!user) return res.status(401).json({ message: 'User not found' });

    const { accessToken } = await generateTokens(user);
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000
    });
    res.json({ success: true });
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired refresh token' });
  }
});
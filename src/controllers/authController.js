import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

class AuthController {
    async register(req, res) {
        try {
            const { username, email, password } = req.body;
            if (!username || !email || !password) {
                return res.status(400).json({ success: false, message: 'Missing fields' });
            }

            const existing = await User.findByEmail(email);
            if (existing) return res.status(400).json({ success: false, message: 'Email already in use' });

            const user = await User.createUser({ username, email, password });
            return res.status(201).json({ success: true, userId: user.id });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ success: false, message: 'Registration failed' });
        }
    }

    async login(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password) return res.status(400).json({ success: false, message: 'Missing credentials' });

            const user = await User.findByEmail(email);
            if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });

            const match = await User.comparePassword(password, user.password);
            if (!match) return res.status(401).json({ success: false, message: 'Invalid credentials' });

            const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
            res.cookie('jwt', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', maxAge: 24 * 60 * 60 * 1000 });
            return res.json({ success: true });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ success: false, message: 'Login failed' });
        }
    }

    logout(req, res) {
        res.clearCookie('jwt');
        return res.json({ success: true });
    }
}

export default new AuthController();
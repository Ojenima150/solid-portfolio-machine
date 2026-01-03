import jwt from 'jsonwebtoken';
import { promisify } from 'util';
import User from '../models/user.model.js';

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.cookies?.jwt || (req.headers.authorization ? req.headers.authorization.split(' ')[1] : null);
        if (!token) {
            return res.status(401).redirect('/login');
        }

        const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET || 'secret');
        req.user = await User.findById(decoded.id);
        next();
    } catch (error) {
        console.error(error);
        res.status(401).redirect('/login');
    }
};

export default authMiddleware;
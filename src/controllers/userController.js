import User from '../models/user.model.js';

class UserController {
    async getUserProfile(req, res) {
        try {
            const userId = req.params.id;
            const user = await User.findById(userId);
            if (!user) {
                return res.status(404).render('error', { message: 'User not found' });
            }
            res.render('pages/userProfile', { user });
        } catch (error) {
            console.error(error);
            res.status(500).render('error', { message: 'An error occurred while fetching user profile' });
        }
    }

    async updateUserProfile(req, res) {
        try {
            const userId = req.params.id;
            const updatedData = req.body;
            const updatedUser = await User.findByIdAndUpdate(userId, updatedData, { new: true });
            if (!updatedUser) {
                return res.status(404).render('error', { message: 'User not found' });
            }
            res.redirect(`/users/${userId}`);
        } catch (error) {
            console.error(error);
            res.status(500).render('error', { message: 'An error occurred while updating user profile' });
        }
    }

    async deleteUser(req, res) {
        try {
            const userId = req.params.id;
            const deleted = await User.findByIdAndDelete(userId);
            if (!deleted) {
                return res.status(404).json({ success: false, message: 'User not found' });
            }
            res.json({ success: true });
        } catch (error) {
            console.error(error);
            res.status(500).json({ success: false, message: 'Could not delete user' });
        }
    }
}

export default new UserController();
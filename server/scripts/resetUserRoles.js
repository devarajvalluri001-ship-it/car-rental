import mongoose from 'mongoose';
import User from '../models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const resetUserRoles = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Update all users to have 'user' role
        const result = await User.updateMany(
            { role: 'owner' }, // Find all users with 'owner' role
            { role: 'user' }   // Set their role to 'user'
        );

        console.log(`Updated ${result.modifiedCount} users from 'owner' to 'user' role`);

        // Close connection
        await mongoose.connection.close();
        console.log('Database connection closed');

    } catch (error) {
        console.error('Error resetting user roles:', error);
        process.exit(1);
    }
};

resetUserRoles();

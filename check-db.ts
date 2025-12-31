import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

async function check() {
    try {
        await mongoose.connect(process.env.MONGODB_URI!);
        console.log('Connected to MongoDB');

        // Explicitly import models after connection
        const Complaint = mongoose.models.Complaint || mongoose.model('Complaint', new mongoose.Schema({ userId: mongoose.Schema.Types.ObjectId }, { strict: false }));
        const User = mongoose.models.User || mongoose.model('User', new mongoose.Schema({}, { strict: false }));

        const total = await Complaint.countDocuments();
        const withUserId = await Complaint.countDocuments({ userId: { $exists: true } });
        const users = await User.find({});

        console.log('STATS_REPORT_START');
        console.log(`Total Complaints: ${total}`);
        console.log(`With UserID: ${withUserId}`);
        console.log('Users found:');
        users.forEach(u => console.log(`- ID: ${u._id}, Name: ${u.name}, Role: ${u.role}`));
        console.log('STATS_REPORT_END');

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

check();

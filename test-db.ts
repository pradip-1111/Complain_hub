import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const uri = process.env.MONGODB_URI;

console.log('Testing connection to:', uri?.split('@')[1]);

mongoose.connect(uri!, { serverSelectionTimeoutMS: 5000 })
    .then(() => {
        console.log('✅ Success! Connected to MongoDB.');
        process.exit(0);
    })
    .catch(err => {
        console.error('❌ Failed! Connection error:', err.message);
        console.log('\n--- Troubleshooting ---');
        console.log('1. Are you on a restricted network (like a University or Office)?');
        console.log('2. Try using a mobile hotspot to bypass the firewall.');
        console.log('3. Ensure 0.0.0.0/0 is whitelisted in Atlas Network Access.');
        process.exit(1);
    });

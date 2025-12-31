import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Complaint from '@/models/Complaint';
import { getUser } from '@/lib/auth';
import mongoose from 'mongoose';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const user = await getUser();
        if (!user) {
            console.warn('Stats API: Not authenticated');
            return NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 });
        }

        await dbConnect();

        // Base query: if user is not admin, only count their own complaints
        let query: any = {};
        if (user.role !== 'admin') {
            const userIdString = (user.id as any).toString();
            try {
                query.userId = new mongoose.Types.ObjectId(userIdString);
            } catch (err) {
                console.error('Stats API: Invalid User ID format', user.id);
                return NextResponse.json({ success: true, data: { total: 0, pending: 0, inProgress: 0, resolved: 0, highPriority: 0 } });
            }
        }

        console.log(`Stats API: Fetching for role=${user.role}, userId=${user.id}`);

        const [total, pending, inProgress, resolved, highPriority] = await Promise.all([
            Complaint.countDocuments(query),
            Complaint.countDocuments({ ...query, status: 'Pending' }),
            Complaint.countDocuments({ ...query, status: 'In Progress' }),
            Complaint.countDocuments({ ...query, status: 'Resolved' }),
            Complaint.countDocuments({ ...query, priority: 'High' }),
        ]);

        console.log(`Stats API: Response total=${total}`);

        return NextResponse.json({
            success: true,
            data: {
                total,
                pending,
                inProgress,
                resolved,
                highPriority,
                role: user.role
            }
        });
    } catch (error: any) {
        console.error('Stats API Error:', error.message);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

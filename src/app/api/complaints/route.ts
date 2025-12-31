import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Complaint from '@/models/Complaint';
import { sendNewComplaintEmail } from '@/lib/mailer';
import { getUser } from '@/lib/auth';

export async function POST(req: Request) {
    try {
        const user = await getUser();
        if (!user) {
            return NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 });
        }

        await dbConnect();
        const body = await req.json();

        const complaint = await Complaint.create({
            ...body,
            userId: user.id, // Track which user submitted the complaint
        });

        await sendNewComplaintEmail(complaint);

        return NextResponse.json({ success: true, data: complaint }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}

export async function GET(req: Request) {
    try {
        const user = await getUser();
        if (!user || user.role !== 'admin') {
            return NextResponse.json({ success: false, error: 'Admin access required' }, { status: 403 });
        }

        await dbConnect();
        const { searchParams } = new URL(req.url);
        const status = searchParams.get('status');
        const priority = searchParams.get('priority');

        let query: any = {};
        if (status && status !== 'All') query.status = status;
        if (priority && priority !== 'All') query.priority = priority;

        const complaints = await Complaint.find(query).sort({ dateSubmitted: -1 });
        return NextResponse.json({ success: true, data: complaints }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}

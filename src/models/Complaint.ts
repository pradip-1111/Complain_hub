import mongoose, { Schema, model, models } from 'mongoose';

export interface IComplaint {
    userId?: mongoose.Types.ObjectId;
    title: string;
    description: string;
    category: 'Product' | 'Service' | 'Support';
    priority: 'Low' | 'Medium' | 'High';
    status: 'Pending' | 'In Progress' | 'Resolved';
    dateSubmitted: Date;
}

const ComplaintSchema = new Schema<IComplaint>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
    },
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
    },
    category: {
        type: String,
        enum: ['Product', 'Service', 'Support'],
        required: [true, 'Category is required'],
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        required: [true, 'Priority is required'],
    },
    status: {
        type: String,
        enum: ['Pending', 'In Progress', 'Resolved'],
        default: 'Pending',
    },
    dateSubmitted: {
        type: Date,
        default: Date.now,
    },
});

const Complaint = models.Complaint || model<IComplaint>('Complaint', ComplaintSchema);

export default Complaint;

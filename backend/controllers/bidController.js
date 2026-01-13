import Bid from '../models/Bid.js';
import Gig from '../models/Gig.js';
import mongoose from 'mongoose';

export const createBid = async (req, res) => {
    try {
        const { gigId, message, price } = req.body;
        const bid = await Bid.create({
            gigId,
            freelancerId: req.user._id,
            message,
            price,
        });
        res.status(201).json(bid);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};


export const getMyBids = async (req, res) => {
    try {
        const bids = await Bid.find({ freelancerId: req.user._id })
            .populate('gigId', 'title status')
            .sort({ createdAt: -1 });
        res.status(200).json(bids);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const getBidsByGig = async (req, res) => {
    try {
        const { gigId } = req.params;

        // Check if user is owner of gig
        const gig = await Gig.findById(gigId);
        if (!gig) {
            return res.status(404).json({ message: 'Gig not found' });
        }

        if (gig.ownerId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const bids = await Bid.find({ gigId }).populate('freelancerId', 'name email');
        res.status(200).json(bids);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const hireFreelancer = async (req, res) => {
    try {
        const { bidId } = req.params;
        const bid = await Bid.findById(bidId);

        if (!bid) {
            return res.status(404).json({ message: 'Bid not found' });
        }

        const gig = await Gig.findById(bid.gigId);

        if (!gig) {
            return res.status(404).json({ message: 'Gig not found' });
        }

        // Check if user is owner
        if (gig.ownerId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        // Check if already assigned
        if (gig.status === 'assigned') {
            return res.status(400).json({ message: 'Gig already assigned' });
        }

        // Perform updates (without transaction for standalone mongo support)
        gig.status = 'assigned';
        await gig.save();

        bid.status = 'hired';
        await bid.save();

        // Reject other bids
        await Bid.updateMany(
            { gigId: gig._id, _id: { $ne: bidId } },
            { status: 'rejected' }
        );

        // Emit notification to hired freelancer
        if (req.io) {
            req.io.to(bid.freelancerId.toString()).emit('notification', {
                message: `You have been hired for ${gig.title}!`,
                gigId: gig._id
            });
        }

        res.status(200).json({ message: 'Freelancer hired successfully' });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};

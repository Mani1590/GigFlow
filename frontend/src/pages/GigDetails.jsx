import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import BidForm from '../components/BidForm';
import BidList from '../components/BidList';
import { DollarSign, User as UserIcon, Calendar } from 'lucide-react';
import Swal from 'sweetalert2';

const GigDetails = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [gig, setGig] = useState(null);
    const [bids, setBids] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchGigDetails();
    }, [id]);

    const fetchGigDetails = async () => {
        try {
            const { data: gigData } = await axios.get(`http://localhost:5000/api/gigs/${id}`, { withCredentials: true });
            setGig(gigData);

            // If user is owner, fetch bids
            if (user && gigData.ownerId._id === user._id) {
                const { data: bidsData } = await axios.get(`http://localhost:5000/api/bids/${id}`, { withCredentials: true });
                setBids(bidsData);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleBidSubmit = (newBid) => {
        Swal.fire({
            title: 'Success!',
            text: 'Bid placed successfully!',
            icon: 'success',
            timer: 2000,
            showConfirmButton: false
        });
    };

    const handleHire = async (bidId) => {
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "You are about to hire this freelancer. This will reject other bids.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, hire them!'
        });

        if (result.isConfirmed) {
            try {
                await axios.patch(`http://localhost:5000/api/bids/${bidId}/hire`, {}, { withCredentials: true });
                // Refresh data
                fetchGigDetails();
                Swal.fire(
                    'Hired!',
                    'The freelancer has been hired.',
                    'success'
                )
            } catch (error) {
                console.error(error);
                Swal.fire(
                    'Error!',
                    'Failed to hire freelancer.',
                    'error'
                )
            }
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading details...</div>;
    if (!gig) return <div className="p-8 text-center text-red-500">Gig not found</div>;

    const isOwner = user && gig.ownerId._id === user._id;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
                <div className="flex justify-between items-start mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">{gig.title}</h1>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold
            ${gig.status === 'assigned' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                        {gig.status.toUpperCase()}
                    </span>
                </div>

                <div className="flex flex-wrap gap-6 text-gray-600 mb-8 border-b border-gray-100 pb-8">
                    <div className="flex items-center">
                        <UserIcon className="h-5 w-5 mr-2" />
                        <span>Posted by <span className="font-semibold text-gray-900">{gig.ownerId.name}</span></span>
                    </div>
                    <div className="flex items-center">
                        <DollarSign className="h-5 w-5 mr-2" />
                        <span className="font-semibold text-green-600 text-lg">{gig.budget}</span>
                    </div>
                    <div className="flex items-center">
                        <Calendar className="h-5 w-5 mr-2" />
                        <span>{new Date(gig.createdAt).toLocaleDateString()}</span>
                    </div>
                </div>

                <div className="prose max-w-none text-gray-800">
                    <h3 className="text-lg font-semibold mb-2">Description</h3>
                    <p className="whitespace-pre-wrap">{gig.description}</p>
                </div>
            </div>

            {isOwner && (
                <div className="bg-white p-8 rounded-lg shadow-sm">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Proposals ({bids.length})</h2>
                    <BidList bids={bids} isOwner={isOwner} onHire={handleHire} />
                </div>
            )}

            {!isOwner && user && gig.status === 'open' && (
                <BidForm gigId={gig._id} onBidSubmit={handleBidSubmit} />
            )}
        </div>
    );
};

export default GigDetails;

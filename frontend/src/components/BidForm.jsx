import { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

const BidForm = ({ gigId, onBidSubmit }) => {
    const [message, setMessage] = useState('');
    const [price, setPrice] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axios.post('http://localhost:5000/api/bids', {
                gigId,
                message,
                price: Number(price),
            }, { withCredentials: true });

            onBidSubmit(data);
            setMessage('');
            setPrice('');
        } catch (error) {
            console.error(error);
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Failed to place bid',
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mt-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Place a Bid</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Proposal</label>
                    <textarea
                        required
                        rows={3}
                        className="input-field"
                        placeholder="Why are you the best fit?"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bid Amount ($)</label>
                    <input
                        type="number"
                        required
                        className="input-field"
                        placeholder="Your price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />
                </div>
                <button type="submit" disabled={loading} className="btn btn-primary w-full disabled:opacity-50">
                    {loading ? 'Sending Bid...' : 'Submit Bid'}
                </button>
            </form>
        </div>
    );
};

export default BidForm;

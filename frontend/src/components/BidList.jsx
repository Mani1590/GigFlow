import axios from 'axios';

const BidList = ({ bids, isOwner, onHire }) => {
    if (bids.length === 0) {
        return <div className="text-gray-500 italic mt-4">No bids yet.</div>;
    }

    return (
        <div className="space-y-4 mt-4">
            {bids.map((bid) => (
                <div key={bid._id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-semibold text-gray-900">{bid.freelancerId.name}</p>
                            <p className="text-gray-600 text-sm">{bid.freelancerId.email}</p>
                            <p className="mt-2 text-gray-800">{bid.message}</p>
                        </div>
                        <div className="text-right">
                            <span className="text-lg font-bold text-green-600">${bid.price}</span>
                            <div className="mt-2">
                                <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold
                  ${bid.status === 'hired' ? 'bg-green-100 text-green-800' :
                                        bid.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                            'bg-yellow-100 text-yellow-800'}`}>
                                    {bid.status.toUpperCase()}
                                </span>
                            </div>
                        </div>
                    </div>
                    {isOwner && bid.status === 'pending' && (
                        <button
                            onClick={() => onHire(bid._id)}
                            className="mt-4 btn btn-secondary text-sm w-full sm:w-auto"
                        >
                            Hire Freelancer
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
};

export default BidList;

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Briefcase, List, Clock, CheckCircle, XCircle } from 'lucide-react';
import Swal from 'sweetalert2';

const Dashboard = () => {
    const { user } = useAuth();
    const [myGigs, setMyGigs] = useState([]);
    const [myBids, setMyBids] = useState([]);
    const [activeTab, setActiveTab] = useState('gigs'); // 'gigs' or 'bids'
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // Fetch My Gigs
                const gigsRes = await axios.get('http://localhost:5000/api/gigs/my', { withCredentials: true });
                setMyGigs(gigsRes.data);

                // Fetch My Bids
                const bidsRes = await axios.get('http://localhost:5000/api/bids/my', { withCredentials: true });
                setMyBids(bidsRes.data);
            } catch (error) {
                console.error(error);
                Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Failed to load dashboard data',
                });
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchData();
        }
    }, [user]);

    const StatusBadge = ({ status }) => {
        let colors = '';
        let Icon = null;
        switch (status) {
            case 'open':
            case 'pending':
                colors = 'bg-blue-100 text-blue-800';
                Icon = Clock;
                break;
            case 'assigned':
            case 'hired':
                colors = 'bg-green-100 text-green-800';
                Icon = CheckCircle;
                break;
            case 'rejected':
                colors = 'bg-red-100 text-red-800';
                Icon = XCircle;
                break;
            default:
                colors = 'bg-gray-100 text-gray-800';
        }
        return (
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors}`}>
                {Icon && <Icon className="w-3 h-3 mr-1" />}
                {status.toUpperCase()}
            </span>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <Link to="/post-gig" className="btn btn-primary">Post a New Gig</Link>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex">
                        <button
                            onClick={() => setActiveTab('gigs')}
                            className={`${activeTab === 'gigs'
                                ? 'border-primary text-primary'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                } w-1/2 py-4 px-1 text-center border-b-2 font-medium text-sm transition-colors`}
                        >
                            Posted Gigs ({myGigs.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('bids')}
                            className={`${activeTab === 'bids'
                                ? 'border-primary text-primary'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                } w-1/2 py-4 px-1 text-center border-b-2 font-medium text-sm transition-colors`}
                        >
                            My Bids ({myBids.length})
                        </button>
                    </nav>
                </div>

                <div className="p-6">
                    {loading ? (
                        <div className="text-center py-4">Loading...</div>
                    ) : (
                        <>
                            {activeTab === 'gigs' && (
                                <div className="space-y-4">
                                    {myGigs.length === 0 ? (
                                        <div className="text-center py-8 text-gray-500">
                                            You haven't posted any gigs yet.
                                        </div>
                                    ) : (
                                        myGigs.map(gig => (
                                            <div key={gig._id} className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
                                                <div>
                                                    <Link to={`/gigs/${gig._id}`} className="font-semibold text-lg hover:text-primary hover:underline">
                                                        {gig.title}
                                                    </Link>
                                                    <p className="text-sm text-gray-500 max-w-md truncate">{gig.description}</p>
                                                    <div className="mt-2 text-sm text-gray-600">
                                                        Budget: <span className="font-semibold text-green-600">${gig.budget}</span>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col items-end gap-2">
                                                    <StatusBadge status={gig.status} />
                                                    <Link to={`/gigs/${gig._id}`} className="text-sm text-primary hover:underline">
                                                        View Details &rarr;
                                                    </Link>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}

                            {activeTab === 'bids' && (
                                <div className="space-y-4">
                                    {myBids.length === 0 ? (
                                        <div className="text-center py-8 text-gray-500">
                                            You haven't placed any bids yet.
                                        </div>
                                    ) : (
                                        myBids.map(bid => (
                                            <div key={bid._id} className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
                                                <div>
                                                    <div className="text-sm text-gray-500 mb-1">Bid for:</div>
                                                    <Link to={bid.gigId ? `/gigs/${bid.gigId._id}` : '#'} className="font-semibold text-lg hover:text-primary hover:underline">
                                                        {bid.gigId ? bid.gigId.title : 'Deleted Gig'}
                                                    </Link>
                                                    <p className="text-sm text-gray-600 mt-1">My Proposal: "{bid.message}"</p>
                                                </div>
                                                <div className="flex flex-col items-end gap-2">
                                                    <StatusBadge status={bid.status} />
                                                    <span className="font-bold text-green-600">${bid.price}</span>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

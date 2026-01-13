import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Search, DollarSign } from 'lucide-react';
import clsx from 'clsx';

const Home = () => {
    const [gigs, setGigs] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchGigs();
    }, []); // Initial load

    const fetchGigs = async (searchQuery = '') => {
        try {
            setLoading(true);
            const { data } = await axios.get(`http://localhost:5000/api/gigs?search=${searchQuery}`);
            setGigs(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchGigs(search);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Find the perfect gig</h1>
                <form onSubmit={handleSearch} className="flex gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <input
                            type="text"
                            placeholder="Search for services..."
                            className="input-field pl-10"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">
                        Search
                    </button>
                </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    <p>Loading gigs...</p>
                ) : gigs.length > 0 ? (
                    gigs.map((gig) => (
                        <div key={gig._id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col h-full border border-gray-100">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{gig.title}</h3>
                            <p className="text-gray-600 mb-4 flex-1 line-clamp-3">{gig.description}</p>
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                                <span className="flex items-center text-green-600 font-bold">
                                    <DollarSign className="h-4 w-4 mr-1" />
                                    {gig.budget}
                                </span>
                                <Link to={`/gigs/${gig._id}`} className="text-primary hover:text-indigo-700 font-medium text-sm">
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 col-span-3 text-center py-10">No gigs found. Try a different search.</p>
                )}
            </div>
        </div>
    );
};

export default Home;

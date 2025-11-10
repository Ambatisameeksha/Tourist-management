import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Trash } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import BookingCard from '../components/bookings/BookingCard';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { bookings } from '../services/api';

interface Booking {
  id: number;
  package_id: number;
  booking_date: string;
  status: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  location: string;
  image_url: string;
}

const MyBookings: React.FC = () => {
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [bookingsList, setBookingsList] = useState<Booking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchBookings = async () => {
      try {
        const response = await bookings.getMyBookings();
        setBookingsList(response.data);
      } catch (err: any) {
        console.error('Failed to fetch bookings:', err);
        const message = err.response?.data?.message || 'Failed to fetch bookings';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    let result = [...bookingsList];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((b) =>
        b.title.toLowerCase().includes(q) || b.location.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== 'all') {
      result = result.filter((b) => b.status === statusFilter);
    }

    result.sort(
      (a, b) => new Date(b.booking_date).getTime() - new Date(a.booking_date).getTime()
    );

    setFilteredBookings(result);
  }, [bookingsList, searchQuery, statusFilter]);

  const handleCancelBooking = async (id: number) => {
    try {
      await bookings.cancel(id);
      setBookingsList((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b))
      );
    } catch (err) {
      console.error('Failed to cancel booking:', err);
      setError('Failed to cancel booking');
    }
  };

  if (!isAuthenticated) return null;

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center p-4">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Bookings</h1>
          <p className="text-gray-600">Manage and track all your travel bookings in one place.</p>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Search your bookings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={<Search className="h-5 w-5 text-gray-400" />}
                fullWidth
              />
            </div>
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full h-full px-4 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="all">All Bookings</option>
                <option value="confirmed">Confirmed</option>
                <option value="pending">Pending</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        {/* Booking List */}
        {filteredBookings.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <Trash className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-700 mb-2">No bookings found</h2>
            <p className="text-gray-500 mb-6">
              {bookingsList.length > 0
                ? 'No bookings match your current filters.'
                : "You haven't made any bookings yet."}
            </p>
            <Button onClick={() => navigate('/packages')}>Explore Packages</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <img
                  src={booking.image_url}
                  alt={booking.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h2 className="text-xl font-semibold mb-2">{booking.title}</h2>
                  <p className="text-gray-600 mb-2">{booking.description}</p>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">Duration: {booking.duration}</span>
                    <span className="text-gray-700">Location: {booking.location}</span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-bold">${booking.price}</span>
                    <span
                      className={`px-2 py-1 rounded ${
                        booking.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : booking.status === 'cancelled'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </div>
                  <div className="text-gray-600 mb-4">
                    Booking Date: {new Date(booking.booking_date).toLocaleDateString()}
                  </div>
                  {booking.status === 'pending' && (
                    <button
                      onClick={() => handleCancelBooking(booking.id)}
                      className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition-colors"
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;

// pages/Profile.jsx
import React from 'react';
import { useAuth } from '../../context/authContext';
import { Helmet } from 'react-helmet-async';

const Profile = () => {
  const { currentUser, loading } = useAuth();

  // Wait only while authentication is being checked
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-orange-500" />
      </div>
    );
  }

  // No user after loading finished – not logged in
  if (!currentUser) {
    return (
      <div className="text-center mt-10">
        Please log in to view your profile.
      </div>
    );
  }

  // Helper to get initials from fullName
  const getInitials = (fullName) => {
    if (!fullName) return '?';
    const parts = fullName.trim().split(' ');
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  };

  // Format date nicely
  const formatDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <>      <Helmet>
        <title>My Profile - MSB Energy</title>
        <meta name="description" content="View and manage your profile information on MSB Energy. Update your details, check your account status, and more." />
      </Helmet>
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white shadow rounded-lg overflow-hidden">
        {/* Profile photo / avatar header */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-8 flex justify-center">
          {currentUser.profilePhoto ? (
            <img
              src={currentUser.profilePhoto}
              alt={currentUser.fullName}
              className="w-32 h-32 rounded-full border-4 border-white object-cover"
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-gray-300 flex items-center justify-center text-3xl font-bold text-gray-700 border-4 border-white">
              {getInitials(currentUser.fullName)}
            </div>
          )}
        </div>

        {/* User info */}
        <div className="p-6 space-y-4">
          <div>
            <h2 className="text-2xl font-bold">{currentUser.fullName || 'No name'}</h2>
            <p className="text-gray-500">{currentUser.email}</p>
          </div>

          {currentUser.role && (
            <div>
              <span className={`inline-block px-3 py-1 text-sm rounded-full ${
                currentUser.role === 'admin' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
              }`}>
                {currentUser.role === 'admin' ? 'Administrator' : 'Customer'}
              </span>
            </div>
          )}

          <div className="flex items-center gap-2">
            <span className="font-medium">Verified account:</span>
            {currentUser.isVerified ? (
              <span className="text-green-600 flex items-center gap-1">✓ Yes</span>
            ) : (
              <span className="text-yellow-600">Not verified</span>
            )}
          </div>

          {currentUser.phone && currentUser.phone.trim() !== '' && (
            <div>
              <span className="font-medium">Phone:</span> {currentUser.phone}
            </div>
          )}

          {(currentUser.address?.street || currentUser.address?.city || currentUser.address?.country) && (
            <div>
              <span className="font-medium">Address:</span>
              <div className="mt-1 text-gray-700">
                {currentUser.address.street && <div>{currentUser.address.street}</div>}
                {(currentUser.address.city || currentUser.address.country) && (
                  <div>
                    {currentUser.address.city && <span>{currentUser.address.city}</span>}
                    {currentUser.address.city && currentUser.address.country && <span>, </span>}
                    {currentUser.address.country && <span>{currentUser.address.country}</span>}
                  </div>
                )}
              </div>
            </div>
          )}

          {currentUser.lastLoginAt && (
            <div className="text-sm text-gray-500 pt-2 border-t">
              Last login: {formatDate(currentUser.lastLoginAt)}
            </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
};

export default Profile;
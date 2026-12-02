import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/authContext';
import { 
  changePassword, updatePrimaryEmail, addRecoveryEmail, removeRecoveryEmail,
  updateNotificationPrefs, deleteAccount
} from '../../API/securityAPI.js';
import { Shield, Key, Mail, Bell, AlertTriangle, CheckCircle } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Security = () => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [emailForm, setEmailForm] = useState({ email: '', password: '' });
  const [recoveryEmailInput, setRecoveryEmailInput] = useState('');
  const [notificationPrefs, setNotificationPrefs] = useState({
    loginAlerts: true,
    passwordChangeAlerts: true,
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [modal, setModal] = useState({ show: false, title: '', message: '' });

  useEffect(() => {
    if (user) {
      setNotificationPrefs({
        loginAlerts: user.notificationPrefs?.loginAlerts ?? true,
        passwordChangeAlerts: user.notificationPrefs?.passwordChangeAlerts ?? true,
      });
    }
  }, [user]);

  const showModal = (title, msg) => {
    setModal({ show: true, title, message: msg });
    setTimeout(() => setModal({ show: false, title: '', message: '' }), 3000);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwordForm.new !== passwordForm.confirm) {
      setMessage({ text: 'New passwords do not match', type: 'error' });
      return;
    }
    setLoading(true);
    try {
      await changePassword({ currentPassword: passwordForm.current, newPassword: passwordForm.new });
      showModal('Success', 'Password changed successfully!');
      setPasswordForm({ current: '', new: '', confirm: '' });
    } catch (err) {
      setMessage({ text: err.response?.data?.message || 'Failed', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updatePrimaryEmail({ newEmail: emailForm.email, password: emailForm.password });
      showModal('Email Updated', 'Primary email updated. Please verify your new email.');
      setEmailForm({ email: '', password: '' });
      document.getElementById('emailModal')?.close();
    } catch (err) {
      setMessage({ text: err.response?.data?.message || 'Failed', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleAddRecoveryEmail = async () => {
    if (!recoveryEmailInput.trim()) return;
    setLoading(true);
    try {
      await addRecoveryEmail(recoveryEmailInput);
      showModal('Recovery Email Added', `${recoveryEmailInput} has been added as your recovery email.`);
      setUser({ ...user, recoveryEmail: recoveryEmailInput });
      setRecoveryEmailInput('');
    } catch (err) {
      setMessage({ text: err.response?.data?.message || 'Failed', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveRecoveryEmail = async () => {
    setLoading(true);
    try {
      await removeRecoveryEmail();
      showModal('Recovery Email Removed', 'Recovery email has been removed.');
      setUser({ ...user, recoveryEmail: null });
    } catch (err) {
      setMessage({ text: 'Failed to remove', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleNotificationChange = async (key, value) => {
    const newPrefs = { ...notificationPrefs, [key]: value };
    setNotificationPrefs(newPrefs);
    try {
      await updateNotificationPrefs(newPrefs);
      showModal('Preferences Updated', `${key === 'loginAlerts' ? 'Login alerts' : 'Password change alerts'} turned ${value ? 'ON' : 'OFF'}.`);
    } catch (err) {
      setMessage({ text: 'Failed to update preferences', type: 'error' });
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteAccount();
      showModal('Account Deleted', 'Your account has been permanently deleted.');
      setTimeout(() => window.location.href = '/logout', 2000);
    } catch (err) {
      setMessage({ text: 'Failed to delete account', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>      <Helmet>
        <title>Security Settings - MSB Energy</title>
        <meta name="description" content="Manage your account security settings on MSB Energy. Change your password, update email, set notification preferences, and more." />
      </Helmet>
      
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Shield className="w-7 h-7 text-orange-500" /> Security Settings
        </h1>
        <p className="text-gray-500 mt-1">Manage your account security and keep your information safe.</p>
      </div>

      {message.text && (
        <div className={`mb-4 p-3 rounded ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message.text}
        </div>
      )}

      <Section title="Password & Authentication" icon={Key}>
        <div>
          <h3 className="font-semibold mb-2">Change Password</h3>
          <form onSubmit={handleChangePassword} className="space-y-3 max-w-md">
            <input type="password" placeholder="Current Password" className="w-full border rounded p-2"
              value={passwordForm.current} onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })} required />
            <input type="password" placeholder="New Password" className="w-full border rounded p-2"
              value={passwordForm.new} onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })} required />
            <input type="password" placeholder="Confirm New Password" className="w-full border rounded p-2"
              value={passwordForm.confirm} onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })} required />
            <button type="submit" disabled={loading} className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600">
              Change
            </button>
          </form>
        </div>
      </Section>

      <Section title="Email & Recovery" icon={Mail}>
        <div className="space-y-6">
          <div>
            <label className="font-semibold block">Primary Email</label>
            <p className="text-gray-600">{user?.email} <span className="text-green-600 text-sm ml-2">✔ Verified</span></p>
            <button onClick={() => document.getElementById('emailModal').showModal()} className="text-orange-500 text-sm mt-1">Edit</button>
          </div>
          <div>
            <label className="font-semibold block">Recovery Email</label>
            {user?.recoveryEmail ? (
              <div className="flex items-center gap-3">
                <span>{user.recoveryEmail}</span>
                <button onClick={handleRemoveRecoveryEmail} className="text-red-500 text-sm">Remove</button>
              </div>
            ) : (
              <div className="flex gap-2 max-w-md">
                <input type="email" placeholder="Add recovery email" className="border rounded p-2 flex-1"
                  value={recoveryEmailInput} onChange={(e) => setRecoveryEmailInput(e.target.value)} />
                <button onClick={handleAddRecoveryEmail} className="bg-orange-500 text-white px-3 rounded">Add</button>
              </div>
            )}
          </div>
          <div>
            <h3 className="font-semibold mb-2">Email Notifications</h3>
            <div className="space-y-2">
              <Toggle label="Login alerts" checked={notificationPrefs.loginAlerts}
                onChange={(val) => handleNotificationChange('loginAlerts', val)} />
              <Toggle label="Password change alerts" checked={notificationPrefs.passwordChangeAlerts}
                onChange={(val) => handleNotificationChange('passwordChangeAlerts', val)} />
            </div>
          </div>
        </div>
      </Section>

      <Section title="Danger Zone" icon={AlertTriangle} danger>
        <div>
          <h3 className="font-bold text-red-600">Delete Account</h3>
          <p className="text-sm text-gray-500">Permanently delete your account and all data. This action cannot be undone.</p>
          <button onClick={() => setShowDeleteConfirm(true)} className="mt-2 bg-red-600 text-white px-4 py-1 rounded">Delete Account</button>
        </div>
      </Section>

      {/* Email Change Modal */}
      <dialog id="emailModal" className="rounded shadow p-6 w-96">
        <form onSubmit={handleUpdateEmail}>
          <h2 className="text-xl font-bold mb-4">Change Primary Email</h2>
          <input type="email" placeholder="New Email" className="w-full border rounded p-2 mb-3"
            value={emailForm.email} onChange={(e) => setEmailForm({ ...emailForm, email: e.target.value })} required />
          <input type="password" placeholder="Your Password" className="w-full border rounded p-2 mb-4"
            value={emailForm.password} onChange={(e) => setEmailForm({ ...emailForm, password: e.target.value })} required />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => document.getElementById('emailModal').close()} className="px-4 py-2 border rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-orange-500 text-white rounded">Update</button>
          </div>
        </form>
      </dialog>

      {/* Delete Confirmation */}
      {showDeleteConfirm && (
        <ConfirmDialog
          title="Delete Account"
          message="This action is permanent. All your data will be lost."
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteConfirm(false)}
        />
      )}

      {/* Success Modal */}
      {modal.show && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-96 text-center">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <h3 className="text-xl font-bold mb-2">{modal.title}</h3>
            <p className="text-gray-600">{modal.message}</p>
          </div>
        </div>
      )}
    </div>
    </>
  );
};

const Section = ({ title, icon: Icon, children, danger }) => (
  <div className={`border rounded-lg p-5 mb-6 ${danger ? 'border-red-200 bg-red-50' : ''}`}>
    <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
      {Icon && <Icon className="w-5 h-5" />} {title}
    </h2>
    {children}
  </div>
);

const Toggle = ({ label, checked, onChange }) => (
  <label className="flex items-center justify-between cursor-pointer">
    <span>{label}</span>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${checked ? 'bg-orange-500' : 'bg-gray-300'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  </label>
);

const ConfirmDialog = ({ title, message, onConfirm, onCancel }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded shadow-lg w-96">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{message}</p>
      <div className="flex justify-end gap-2">
        <button onClick={onCancel} className="px-4 py-2 border rounded">Cancel</button>
        <button onClick={onConfirm} className="px-4 py-2 bg-red-600 text-white rounded">Confirm</button>
      </div>
    </div>
  </div>
);

export default Security;
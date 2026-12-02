import API from '../API/axiosInstance.js'
export const changePassword = (data) => API.patch('/security/change-password', data);
export const updatePrimaryEmail = (data) => API.patch('/security/update-primary-email', data);
export const addRecoveryEmail = (email) => API.post('/security/add-recovery-email', { recoveryEmail: email });
export const removeRecoveryEmail = () => API.delete('/security/remove-recovery-email');
export const updateNotificationPrefs = (prefs) => API.patch('/security/notification-preferences', prefs);
export const deleteAccount = () => API.delete('/security/delete-account');
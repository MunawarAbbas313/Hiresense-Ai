import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiLock, FiSave, FiShield, FiCreditCard, FiStar, FiCheckCircle, FiEye, FiEyeOff, FiKey } from 'react-icons/fi';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';

export default function RecruiterSettings() {
    const { user, updateUser } = useAuth();
    const [name, setName] = useState(user?.name || '');
    const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
    const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });

    const [oldPassword, setOldPassword] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
    const [passwordMessage, setPasswordMessage] = useState({ type: '', text: '' });
    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setIsUpdatingProfile(true);
        setProfileMessage({ type: '', text: '' });
        try {
            const { data } = await api.put('/auth/profile', { name });
            updateUser({ ...user, name });
            setProfileMessage({ type: 'success', text: 'Profile updated successfully!' });
        } catch (error) {
            setProfileMessage({ type: 'error', text: error.response?.data?.error || 'Failed to update profile' });
        } finally {
            setIsUpdatingProfile(false);
        }
    };

    const handleUpdatePassword = async (e) => {
        e.preventDefault();
        setPasswordMessage({ type: '', text: '' });
        if (!oldPassword) { setPasswordMessage({ type: 'error', text: 'Please enter your current password' }); return; }
        if (!password || password.length < 6) { setPasswordMessage({ type: 'error', text: 'New password must be at least 6 characters' }); return; }
        if (password !== confirmPassword) { setPasswordMessage({ type: 'error', text: 'New passwords do not match' }); return; }
        setIsUpdatingPassword(true);
        try {
            await api.put('/auth/profile', { oldPassword, password });
            setPasswordMessage({ type: 'success', text: 'Password updated successfully!' });
            setOldPassword(''); setPassword(''); setConfirmPassword('');
        } catch (error) {
            setPasswordMessage({ type: 'error', text: error.response?.data?.error || 'Failed to update password' });
        } finally {
            setIsUpdatingPassword(false);
        }
    };

    const inputCls = "w-full bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
    const labelCls = "block text-sm font-semibold text-slate-200 mb-1.5";
    const cardCls = "bg-slate-800 rounded-xl p-6 border border-slate-700/50";

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col text-slate-200">
            <Navbar />
            <div className="flex flex-1 overflow-hidden">
                <div className="hidden md:flex"><Sidebar /></div>
                <main className="flex-1 overflow-y-auto p-4 sm:p-8">
                    <div className="max-w-3xl mx-auto pb-12">

                        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-8">Account Settings</h1>

                        <div className="flex flex-col gap-8">
                            {/* Profile */}
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={cardCls}>
                                <div className="flex items-center gap-3 mb-6">
                                    <FiUser className="text-blue-500 text-xl" />
                                    <h2 className="text-lg font-bold text-white">Profile Information</h2>
                                </div>
                                <form onSubmit={handleUpdateProfile}>
                                    {profileMessage.text && (
                                        <div className={`mb-4 p-3 rounded-lg text-sm font-medium ${profileMessage.type === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                            {profileMessage.text}
                                        </div>
                                    )}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                                        <div>
                                            <label className={labelCls}>Full Name</label>
                                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="Your name" required />
                                        </div>
                                        <div>
                                            <label className={labelCls}>Email Address</label>
                                            <input type="email" defaultValue={user?.email || ''} className={inputCls} disabled title="Email address cannot be changed" />
                                        </div>
                                    </div>
                                    <div className="mt-6 flex justify-end">
                                        <button type="submit" disabled={isUpdatingProfile || name === user?.name}
                                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                                            <FiSave /> {isUpdatingProfile ? 'Saving...' : 'Save Changes'}
                                        </button>
                                    </div>
                                </form>
                            </motion.div>

                            {/* Security */}
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={cardCls}>
                                <div className="flex items-center gap-3 mb-6">
                                    <FiShield className="text-blue-500 text-xl" />
                                    <h2 className="text-lg font-bold text-white">Security</h2>
                                </div>
                                <form onSubmit={handleUpdatePassword}>
                                    {passwordMessage.text && (
                                        <div className={`mb-4 p-3 rounded-lg text-sm font-medium ${passwordMessage.type === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                            {passwordMessage.text}
                                        </div>
                                    )}
                                    <div className="mb-4">
                                        <label className={labelCls}>Current Password</label>
                                        <div className="relative">
                                            <input type={showOldPassword ? "text" : "password"} value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} className={`${inputCls} pr-10`} placeholder="Enter current password" required />
                                            <button type="button" onClick={() => setShowOldPassword(!showOldPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors">
                                                {showOldPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className={labelCls}>New Password</label>
                                            <div className="relative">
                                                <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className={`${inputCls} pr-10`} placeholder="Min 6 characters" minLength={6} required />
                                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors">
                                                    {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                                </button>
                                            </div>
                                        </div>
                                        <div>
                                            <label className={labelCls}>Confirm New Password</label>
                                            <div className="relative">
                                                <input type={showConfirmPassword ? "text" : "password"} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={`${inputCls} pr-10`} placeholder="Re-type new password" minLength={6} required />
                                                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors">
                                                    {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-6 flex justify-start">
                                        <button type="submit" disabled={isUpdatingPassword || !oldPassword || !password || !confirmPassword}
                                            className="flex items-center gap-2 border border-slate-600 hover:bg-slate-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                                            <FiLock /> {isUpdatingPassword ? 'Updating...' : 'Update Password'}
                                        </button>
                                    </div>
                                </form>
                            </motion.div>

                            {/* API Key Placeholder */}
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className={cardCls}>
                                <div className="flex items-center gap-3 mb-4">
                                    <FiKey className="text-blue-500 text-xl" />
                                    <h2 className="text-lg font-bold text-white">AI API Configuration</h2>
                                </div>
                                <p className="text-sm text-slate-400 mb-4">Configure your AI API key to enable advanced resume analysis and candidate scoring.</p>
                                <div className="bg-slate-900/50 border border-slate-700/30 rounded-lg p-4">
                                    <p className="text-xs text-slate-500 font-medium">API Key configuration will be available soon. Contact support for early access.</p>
                                </div>
                            </motion.div>

                            {/* Subscription */}
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={cardCls}>
                                <div className="flex items-center gap-3 mb-2">
                                    <FiCreditCard className="text-blue-500 text-xl" />
                                    <h2 className="text-lg font-bold text-white">Subscription & Billing</h2>
                                </div>
                                <p className="text-sm text-slate-400 mb-6">
                                    You are currently on the <strong className="capitalize text-white">{user?.subscriptionPlan || 'Free'}</strong> plan.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="p-5 border border-slate-700 rounded-xl bg-slate-800/50 relative">
                                        <h3 className="text-lg font-bold text-white mb-1">Recruiter Starter</h3>
                                        <div className="text-2xl font-extrabold text-white mb-4">$49<span className="text-xs font-medium text-slate-400">/mo</span></div>
                                        <ul className="flex flex-col gap-2 mb-6">
                                            <li className="text-sm text-slate-400 flex gap-2 items-start"><FiCheckCircle className="text-green-500 mt-0.5 shrink-0" /> 50 candidate analyses/mo</li>
                                            <li className="text-sm text-slate-400 flex gap-2 items-start"><FiCheckCircle className="text-green-500 mt-0.5 shrink-0" /> 5 active projects</li>
                                            <li className="text-sm text-slate-400 flex gap-2 items-start"><FiCheckCircle className="text-green-500 mt-0.5 shrink-0" /> Basic ATS scoring</li>
                                        </ul>
                                        <button className="w-full py-2 px-4 rounded-lg border border-slate-600 text-slate-200 text-sm font-semibold hover:bg-slate-700 transition-colors">
                                            Current Plan
                                        </button>
                                    </div>
                                    <div className="p-5 border-2 border-blue-500 rounded-xl bg-slate-800/50 relative shadow-[0_8px_24px_rgba(37,99,235,0.08)]">
                                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full whitespace-nowrap">Recommended</div>
                                        <h3 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
                                            Recruiter Pro <FiStar className="fill-blue-500 text-blue-500 text-sm" />
                                        </h3>
                                        <div className="text-2xl font-extrabold text-white mb-4">$149<span className="text-xs font-medium text-slate-400">/mo</span></div>
                                        <ul className="flex flex-col gap-2 mb-6">
                                            <li className="text-sm text-white font-medium flex gap-2 items-start"><FiCheckCircle className="text-blue-500 mt-0.5 shrink-0" /> Unlimited analyses</li>
                                            <li className="text-sm text-white font-medium flex gap-2 items-start"><FiCheckCircle className="text-blue-500 mt-0.5 shrink-0" /> Unlimited projects + ATS</li>
                                            <li className="text-sm text-white font-medium flex gap-2 items-start"><FiCheckCircle className="text-blue-500 mt-0.5 shrink-0" /> AI recommendations</li>
                                            <li className="text-sm text-white font-medium flex gap-2 items-start"><FiCheckCircle className="text-blue-500 mt-0.5 shrink-0" /> Team collaboration</li>
                                        </ul>
                                        <button className="w-full py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors">
                                            Upgrade to Pro
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHelpCircle, FiChevronDown, FiChevronUp, FiBookOpen, FiMail, FiZap, FiUsers, FiUpload, FiFilter } from 'react-icons/fi';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';

const FAQS = [
    {
        q: 'How do I create a hiring project?',
        a: 'Navigate to the Projects page and click "New Project". Follow the step-by-step wizard: enter the job title and details, paste the full job description, add required skills, then optionally upload candidate resumes for AI analysis.',
    },
    {
        q: 'How does the AI candidate ranking work?',
        a: 'When you upload resumes, our AI extracts text, parses skills and experience, then scores each candidate against your job description. Candidates are ranked by a composite score considering skill match, experience, education, and semantic relevance. The top candidates are automatically flagged as "Recommended".',
    },
    {
        q: 'Can I upload multiple resumes at once?',
        a: 'Yes! Our bulk upload feature supports up to 50 resumes at a time. Accepted formats include PDF, DOCX, and TXT files. Each resume is individually analyzed and scored against your job description.',
    },
    {
        q: 'What do the hiring stages mean?',
        a: 'Candidates move through stages: Applied → Shortlisted → Interview → Hired. You can also Reject candidates at any stage. Move candidates between stages by clicking the stage dropdown on each candidate\'s row.',
    },
    {
        q: 'How do I filter and shortlist candidates?',
        a: 'On the project detail page, use the Pipeline or Table view to see all candidates. You can sort by ATS score, filter by stage, and drag candidates between hiring stages. Recommended candidates are highlighted for easy identification.',
    },
    {
        q: 'What data is stored about candidates?',
        a: 'We store the candidate\'s name, email, ATS score, skill match score, experience level, ranking score, current stage, notes you add, and timestamps for when they were reviewed or rejected. All resume text is securely stored for re-analysis.',
    },
    {
        q: 'Can I add notes to candidates?',
        a: 'Yes. On the project detail page, click on any candidate to expand their profile. You can add interview notes, feedback, or any comments that will be saved and visible to your team.',
    },
    {
        q: 'How do I close or delete a project?',
        a: 'You can change a project\'s status to "Closed" or "Paused" from the project settings. Deleting a project permanently removes it and all associated candidate data.',
    },
];

const GETTING_STARTED = [
    { icon: FiZap, title: 'Create your first project', desc: 'Set up a hiring project with job details and required skills.' },
    { icon: FiUpload, title: 'Upload candidate resumes', desc: 'Bulk upload resumes (PDF/DOCX) for AI-powered analysis and scoring.' },
    { icon: FiUsers, title: 'Review ranked candidates', desc: 'See candidates ranked by ATS score. Top picks are auto-recommended.' },
    { icon: FiFilter, title: 'Filter & move through stages', desc: 'Shortlist, interview, and hire — all from one dashboard.' },
];

export default function RecruiterHelp() {
    const [openFaq, setOpenFaq] = useState(null);

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col text-slate-200">
            <Navbar />
            <div className="flex flex-1 overflow-hidden">
                <div className="hidden md:flex"><Sidebar /></div>
                <main className="flex-1 overflow-y-auto p-4 sm:p-8">
                    <div className="max-w-3xl mx-auto pb-12">

                        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">Help Center</h1>
                        <p className="text-slate-400 text-sm mb-8">Everything you need to know about using the recruiter workspace.</p>

                        {/* Getting Started */}
                        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-800 rounded-xl border border-slate-700/50 p-6 mb-8">
                            <div className="flex items-center gap-3 mb-5">
                                <FiBookOpen className="text-blue-500" size={20} />
                                <h2 className="text-lg font-bold text-white">Getting Started</h2>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {GETTING_STARTED.map((step, i) => (
                                    <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }}
                                        className="flex gap-3 p-4 bg-slate-900/50 rounded-lg border border-slate-700/30">
                                        <div className="w-9 h-9 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 shrink-0">
                                            <step.icon size={16} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-white">{step.title}</p>
                                            <p className="text-xs text-slate-400 mt-0.5">{step.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* FAQ */}
                        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-slate-800 rounded-xl border border-slate-700/50 p-6 mb-8">
                            <div className="flex items-center gap-3 mb-5">
                                <FiHelpCircle className="text-blue-500" size={20} />
                                <h2 className="text-lg font-bold text-white">Frequently Asked Questions</h2>
                            </div>
                            <div className="space-y-2">
                                {FAQS.map((faq, i) => (
                                    <div key={i} className="border border-slate-700/40 rounded-lg overflow-hidden">
                                        <button
                                            onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                            className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-700/20 transition-colors">
                                            <span className="text-sm font-medium text-white pr-4">{faq.q}</span>
                                            {openFaq === i ? <FiChevronUp className="text-slate-400 shrink-0" /> : <FiChevronDown className="text-slate-400 shrink-0" />}
                                        </button>
                                        <AnimatePresence>
                                            {openFaq === i && (
                                                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
                                                    <div className="px-4 pb-4 text-sm text-slate-400 leading-relaxed">{faq.a}</div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Contact Support */}
                        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-slate-800 rounded-xl border border-slate-700/50 p-6">
                            <div className="flex items-center gap-3 mb-3">
                                <FiMail className="text-blue-500" size={20} />
                                <h2 className="text-lg font-bold text-white">Need More Help?</h2>
                            </div>
                            <p className="text-sm text-slate-400 mb-4">Can't find what you're looking for? Our support team is here to help.</p>
                            <a href="mailto:support@hiresense.ai" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors text-sm">
                                <FiMail size={14} /> Contact Support
                            </a>
                        </motion.div>

                    </div>
                </main>
            </div>
        </div>
    );
}

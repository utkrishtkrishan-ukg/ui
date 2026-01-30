import { motion } from 'framer-motion'
import { Heart, Pill, Scale, Award, Stethoscope, ClipboardCheck, Users, ShieldCheck } from 'lucide-react'
import AgentCard from './AgentCard'
import TrustScoreCircle from './TrustScoreCircle'

export default function TrustPanel() {
    return (
        <motion.aside
            initial={{ x: 320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3, ease: 'easeOut' }}
            className="w-[320px] h-screen bg-[#F1F5F9] border-l border-[#E2E8F0] fixed right-0 top-0 overflow-y-auto"
        >
            {/* Header */}
            <div className="p-6 border-b border-[#E2E8F0] bg-white">
                <h2 className="text-lg font-bold text-[#0F4C81]">Safety Engine</h2>
                <p className="text-sm text-[#6B7280]">Real-time verification status</p>
            </div>

            {/* Trust Score */}
            <div className="p-6 border-b border-[#E2E8F0] flex flex-col items-center bg-white">
                <TrustScoreCircle score={94} size={120} />
                <h3 className="mt-4 font-semibold text-[#0F4C81]">Trust Score</h3>
                <p className="text-xs text-[#6B7280] text-center mt-1">
                    Based on 6 active safety layers
                </p>
            </div>

            {/* Agent Status Cards */}
            <div className="p-6 space-y-3">
                <h3 className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-3">
                    Active Agents
                </h3>

                <AgentCard
                    icon={ClipboardCheck}
                    name="TRIAGE"
                    status="Initial Assessment"
                    color="blue"
                    isProcessing={false}
                />

                <AgentCard
                    icon={Stethoscope}
                    name="CLINICIAN"
                    status="Clinical Analysis"
                    color="teal"
                    isProcessing={true}
                />

                <AgentCard
                    icon={Pill}
                    name="PHARMACIST"
                    status="Drug Database Ready"
                    color="green"
                    isProcessing={false}
                />

                <AgentCard
                    icon={Scale}
                    name="ETHICIST"
                    status="Ethics Validated"
                    color="blue"
                    isProcessing={false}
                />

                <AgentCard
                    icon={ShieldCheck}
                    name="VALIDATOR"
                    status="Safety Checking"
                    color="teal"
                    isProcessing={false}
                />

                <AgentCard
                    icon={Users}
                    name="CONSENSUS"
                    status="Aggregating Results"
                    color="green"
                    isProcessing={false}
                />
            </div>

            {/* Trust Certificate Button */}
            <div className="p-6 border-t border-[#E2E8F0]">
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#0F4C81] text-white font-semibold rounded-xl hover:bg-[#0A3A63] transition-colors shadow-md"
                >
                    <Award className="w-5 h-5" />
                    <span>View Trust Certificate</span>
                </motion.button>
            </div>

            {/* Quick Stats */}
            <div className="p-6 bg-white">
                <h3 className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-4">
                    Session Statistics
                </h3>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#F7F9FC] rounded-xl p-4 border border-[#E2E8F0]">
                        <div className="text-2xl font-bold text-[#0F4C81]">12</div>
                        <div className="text-xs text-[#6B7280]">Queries Validated</div>
                    </div>
                    <div className="bg-[#F7F9FC] rounded-xl p-4 border border-[#E2E8F0]">
                        <div className="text-2xl font-bold text-[#0F4C81]">0</div>
                        <div className="text-xs text-[#EF4444]">Safety Alerts</div>
                    </div>
                    <div className="bg-[#F7F9FC] rounded-xl p-4 border border-[#E2E8F0]">
                        <div className="text-2xl font-bold text-[#0F4C81]">3</div>
                        <div className="text-xs text-[#6B7280]">Drugs Checked</div>
                    </div>
                    <div className="bg-[#F7F9FC] rounded-xl p-4 border border-[#E2E8F0]">
                        <div className="text-2xl font-bold text-[#2E7D32]">100%</div>
                        <div className="text-xs text-[#6B7280]">Compliance</div>
                    </div>
                </div>
            </div>
        </motion.aside>
    )
}

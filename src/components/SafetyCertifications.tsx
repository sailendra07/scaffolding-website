const certifications = [
    {
        name: "OSHA Compliant",
        description: "Fully compliant with Occupational Safety and Health Administration standards",
        icon: (
            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path className="text-gray-900" fill="currentColor" d="M9 12l2 2 4-4" strokeWidth="2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        name: "CISRS Certified",
        description: "Construction Industry Scaffolders Record Scheme certified professionals",
        icon: (
            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
        ),
    },
    {
        name: "ISO 9001",
        description: "Quality Management System certified for consistent service excellence",
        icon: (
            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
    },
    {
        name: "Fully Insured",
        description: "Comprehensive public liability and employer's liability insurance coverage",
        icon: (
            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
    },
];

const stats = [
    { value: "0", label: "Safety Incidents", suffix: "" },
    { value: "100", label: "Safety Compliance", suffix: "%" },
    { value: "500", label: "Trained Workers", suffix: "+" },
    { value: "25", label: "Years Perfect Record", suffix: "+" },
];

export default function SafetyCertifications() {
    return (
        <section id="safety" className="py-24 bg-gray-900 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fbbf24' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">
                        Your Safety is Our Priority
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
                        Safety{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
                            Certifications
                        </span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        We maintain the highest safety standards in the industry. Every
                        project is executed with rigorous safety protocols and certified
                        professionals.
                    </p>
                </div>

                {/* Safety Stats */}
                <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 mb-16 shadow-xl shadow-amber-500/20">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-4xl sm:text-5xl font-bold text-gray-900 mb-2">
                                    {stat.value}
                                    {stat.suffix}
                                </div>
                                <div className="text-gray-900/70 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Certifications Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {certifications.map((cert, index) => (
                        <div
                            key={index}
                            className="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 text-center hover:border-amber-500/50 hover:bg-gray-800 transition-all duration-300"
                        >
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-500/10 text-amber-400 mb-4 group-hover:scale-110 group-hover:bg-amber-500/20 transition-all">
                                {cert.icon}
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">{cert.name}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {cert.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Trust Badge */}
                <div className="mt-16 text-center">
                    <div className="inline-flex items-center gap-4 bg-gray-800/50 border border-gray-700 rounded-full px-8 py-4">
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-gray-900 flex items-center justify-center text-xs font-bold text-gray-900"
                                >
                                    {String.fromCharCode(64 + i)}
                                </div>
                            ))}
                        </div>
                        <div className="text-left">
                            <div className="text-white font-semibold">
                                Trusted by 500+ Clients
                            </div>
                            <div className="text-amber-400 text-sm">★★★★★ 4.9/5 Rating</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

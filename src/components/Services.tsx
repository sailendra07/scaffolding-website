import Link from "next/link";

const services = [
    {
        title: "Residential Scaffolding",
        description:
            "Expert scaffolding solutions for home renovations, extensions, painting, roofing repairs, and general maintenance. Safe access for any residential project.",
        icon: (
            <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
            </svg>
        ),
        features: [
            "Home Extensions & Renovations",
            "Exterior Painting Access",
            "Roof Repairs & Maintenance",
            "Window & Gutter Work",
            "Chimney Repairs",
        ],
        gradient: "from-amber-500 to-orange-500",
    },
    {
        title: "Commercial Scaffolding",
        description:
            "Large-scale scaffolding for commercial buildings, industrial facilities, and major construction projects. Engineered solutions for complex requirements.",
        icon: (
            <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
            </svg>
        ),
        features: [
            "High-Rise Building Access",
            "Industrial Facility Maintenance",
            "Construction Site Solutions",
            "Bridge & Infrastructure Work",
            "Event & Temporary Structures",
        ],
        gradient: "from-gray-700 to-gray-900",
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-gray-950 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-amber-500/5 to-transparent" />
            <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-amber-500/5 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">
                        What We Offer
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
                        Our{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
                            Services
                        </span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        From small residential projects to large commercial developments, we
                        provide tailored scaffolding solutions that prioritize safety and
                        efficiency.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-amber-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10"
                        >
                            {/* Icon */}
                            <div
                                className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} text-white mb-6 group-hover:scale-110 transition-transform`}
                            >
                                {service.icon}
                            </div>

                            {/* Title & Description */}
                            <h3 className="text-2xl font-bold text-white mb-4">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                {service.description}
                            </p>

                            {/* Features List */}
                            <ul className="space-y-3 mb-8">
                                {service.features.map((feature, featureIndex) => (
                                    <li
                                        key={featureIndex}
                                        className="flex items-center gap-3 text-gray-300"
                                    >
                                        <svg
                                            className="w-5 h-5 text-amber-400 flex-shrink-0"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* CTA Link */}
                            <Link
                                href="#contact"
                                className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300 transition-colors group/link"
                            >
                                <span>Request Quote</span>
                                <svg
                                    className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                                    />
                                </svg>
                            </Link>

                            {/* Decorative corner */}
                            <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
                                <div
                                    className={`absolute top-0 right-0 w-28 h-28 -mr-14 -mt-14 bg-gradient-to-br ${service.gradient} opacity-10 rounded-full`}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Info */}
                <div className="mt-16 text-center">
                    <p className="text-gray-500 mb-4">
                        Not sure which service you need?
                    </p>
                    <Link
                        href="#contact"
                        className="inline-flex items-center gap-2 text-white bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-full font-medium transition-colors"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                            />
                        </svg>
                        <span>Talk to Our Experts</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}

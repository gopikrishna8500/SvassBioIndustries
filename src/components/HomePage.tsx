import {
    ArrowUpRight,
    BadgeCheck,
    Box,
    Check,
    Factory,
    Leaf,
    MessageCircle,
    Phone,
    Recycle,
    ShieldCheck,
    ShoppingBag,
    Sparkles,
} from 'lucide-react';

const heroUrl = '/images/svaas-hero.png';

const facilityUrl =
    'https://images.hostinger.com/cf6bbbc5-7b9e-4f13-8176-b5070dcc63c3/afd41d60-1c19-4845-93ac-bf1498393b9e.png';

const carryBagUrl =
    'https://images.pexels.com/photos/8557942/pexels-photo-8557942.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const groceryBagUrl =
    'https://images.pexels.com/photos/11348488/pexels-photo-11348488.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const garbageBagUrl =
    'https://images.pexels.com/photos/3962260/pexels-photo-3962260.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const dCutBagUrl =
    'https://images.pexels.com/photos/25533235/pexels-photo-25533235.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const highlights = [
    {
        icon: Leaf,
        title: 'Plant-based materials',
        text: 'A conscious alternative',
    },
    {
        icon: ShieldCheck,
        title: 'Quality you can trust',
        text: 'Standards that matter',
    },
    {
        icon: Box,
        title: 'Bulk & custom solutions',
        text: 'Built around your needs',
    },
    {
        icon: Factory,
        title: 'Made in India',
        text: 'From Vijayawada, with care',
    },
];

const advantages = [
    {
        icon: Leaf,
        title: '100% Biodegradable',
        text: 'Made from cornstarch and plant materials that decompose naturally without harmful residues.',
    },
    {
        icon: BadgeCheck,
        title: 'Certified Quality',
        text: 'CPCB and AP State certified products meeting the highest quality standards.',
    },
    {
        icon: Recycle,
        title: 'Fully Compostable',
        text: 'Breaks down completely in composting conditions, returning nutrients to soil.',
    },
    {
        icon: ShieldCheck,
        title: 'Premium Durability',
        text: 'Strong and reliable performance without compromising environmental benefits.',
    },
];

const productBenefits = [
    {
        icon: BadgeCheck,
        title: 'Certified Quality',
        text: 'CPCB & AP State certified products',
    },
    {
        icon: Leaf,
        title: '100% Biodegradable',
        text: 'Made from plant-based materials',
    },
    {
        icon: Recycle,
        title: 'Fully Compostable',
        text: 'Returns to earth naturally',
    },
];

const products = [
    {
        id: 1,
        name: 'Carry Bag ( W-Cut)',
        price: 150,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Eco-friendly W-Cut  Carry Bags made from sustainable materials. Available in different sizes, micron thicknesses and load capacities for shopping, retail packaging and everyday use.',
        category: 'Packaging',
        image: '/images/svaas-carry-bag.png',
    },
    {
        id: 2,
        name: 'Carry Bag (D-Cut Shape)',
        price: 150,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Eco-friendly D-Cut Shape Carry Bags designed for retail shopping, packaging and everyday carrying needs. Available in multiple sizes, micron thicknesses and load capacities.',
        category: 'Packaging',
        image: '/images/svaas-d-cut-carry-bag.png',
    },
    {
        id: 3,
        name: 'Pouches',
        price: 150,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Eco-friendly packaging pouches available in multiple sizes and thicknesses, suitable for packaging and everyday product requirements.',
        category: 'Packaging',
        image: '/images/svaas-pouches.png',
    },
    {
        id: 4,
        name: 'Grocery Bags',
        price: 150,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Eco-friendly Grocery Bags made from sustainable materials. Designed for strength and convenience, with multiple sizes and load capacities for groceries, fruits, vegetables and daily essentials.',
        category: 'Packaging',
        image: '/images/svaas-grocery-bag.png',
    },
    {
        id: 5,
        name: 'Garbage Bags',
        price: 150,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Durable garbage bags available in different sizes and micron thicknesses for waste collection and disposal in homes, offices and commercial spaces.',
        category: 'Packaging',
        image: '/images/svaas-garbage-bags.png',
    },
     {
        id: 6,
        name: 'Carry Bag (T-Shirt)',
        price: 150,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Eco-friendly T-Shirt Carry Bags made from sustainable materials. Available in different sizes, micron thicknesses and load capacities for shopping, retail packaging and everyday use.',
        category: 'Packaging',
        image: '/images/svaas-d-cut-carry-bag.png',
    },
];

const productCategories = [
    {
        icon: ShoppingBag,
        title: 'Biodegradable Carry Bags',
        description:
            'Strong, reliable, and eco-friendly bags that are the perfect replacement for conventional plastic shopping bags, allowing consumers to make a responsible choice without compromising on convenience.',
        features: [
            'Multiple sizes available',
            'High tensile strength',
            'Leak-resistant',
            'Comfortable handles',
        ],
    },
    {
        icon: Box,
        title: 'Biodegradable Grocery Bags',
        description:
            'Designed to handle the rigors of grocery shopping, our bags ensure that your produce and other essentials are carried securely, all while being kind to the environment.',
        features: [
            'Food-safe materials',
            'Moisture resistant',
            'Large capacity',
            'Reinforced bottom',
        ],
    },
    {
        icon: Recycle,
        title: 'Biodegradable Garbage Bags',
        description:
            'An essential for responsible waste disposal, our garbage bags are fully compostable, breaking down naturally and reducing the burden on our landfills.',
        features: [
            'Various sizes',
            'Puncture resistant',
            'Odor control',
            'Easy tie handles',
        ],
    },
    {
        icon: ShieldCheck,
        title: 'Medical Waste Management Bags',
        description:
            'Recognizing the critical need for safe and sustainable disposal of medical waste, we manufacture specialized bags that adhere to stringent quality standards, ensuring the safe containment and decomposition of biohazardous materials.',
        features: [
            'Medical grade quality',
            'Color-coded options',
            'Leak-proof sealing',
            'Regulatory compliant',
        ],
    },
];

const processSteps = [
    {
        number: '1',
        title: 'Raw Materials',
        text: 'Sourcing premium cornstarch and plant-based derivatives for optimal biodegradability',
    },
    {
        number: '2',
        title: 'Processing',
        text: 'Advanced extrusion and molding techniques to create durable, flexible bags',
    },
    {
        number: '3',
        title: 'Quality Control',
        text: 'Rigorous testing for strength, biodegradability, and compliance with standards',
    },
    {
        number: '4',
        title: 'Packaging',
        text: 'Eco-friendly packaging and distribution to maintain product integrity',
    },
];

const values = [
    {
        icon: Leaf,
        title: 'Conscious by design',
        text: 'Plant-based alternatives to conventional plastic packaging.',
    },
    {
        icon: Check,
        title: 'Quality at every step',
        text: 'Careful processing and checks for dependable everyday use.',
    },
    {
        icon: Sparkles,
        title: 'Made for your needs',
        text: 'Discuss size, quantity and custom requirements with our team.',
    },
    {
        icon: MessageCircle,
        title: 'A long-term partner',
        text: 'Personal support, clear communication and bulk-order assistance.',
    },
];

interface HomePageProps {
    onOpenQuote: () => void;
}

function HomePage({ onOpenQuote }: HomePageProps) {
    return (
        <>

            <section id="home" className="w-full">
                <div className="relative isolate min-h-[650px] h-[85vh] max-h-[800px] w-full overflow-hidden bg-[#0a2b1d]">

                    {/* Hero background image */}
                    <img
                        src={heroUrl}
                        alt="Eco-friendly biodegradable packaging"
                        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
                    />

                    {/* Dark gradient for readable text */}
                    <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#082d1e]/95 via-[#0c3021]/75 to-[#0c3021]/10" />

                    {/* Decorative corners */}
                    <div className="absolute left-6 top-6 z-20 h-10 w-10 border-l border-t border-[#d5e5a9]/40" />
                    <div className="absolute bottom-6 right-6 z-20 h-10 w-10 border-b border-r border-[#d5e5a9]/40" />

                    {/* Main hero content */}
                    <div className="absolute left-[6%] top-1/2 z-20 w-[88%] max-w-[590px] -translate-y-1/2 text-white">

                        <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[2px] text-[#d5e5bc]">
                            <span className="h-2 w-2 rounded-full bg-[#d5e5a9]" />
                            Nature-inspired. Future-focused.
                        </p>

                        <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-1.5px] sm:text-5xl md:text-6xl lg:text-7xl">
                            Sustainable
                            <br />
                            Solutions
                            <br />
                            for a <em className="text-[#d5e5a9]">Greener</em>
                            <br />
                            <em className="text-[#d5e5a9]">Tomorrow</em>
                        </h1>

                        <p className="mt-6 max-w-[490px] text-sm leading-7 text-white/90 md:text-base">
                            Thoughtfully made biodegradable packaging.
                            <br />
                            Built for your business. Better for our world.
                        </p>

                        {/* Hero buttons */}
                        <div className="mt-7 flex flex-wrap items-center gap-5">

                            <a
                                href="#products"
                                className="inline-flex min-h-[54px] items-center gap-3 rounded-md bg-[#17623f] px-6 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#217b50]"
                            >
                                Explore Products
                                <ArrowUpRight size={17} />
                            </a>

                            <button
                                onClick={onOpenQuote}
                                className="inline-flex items-center gap-2 border-b border-white/70 py-3 text-sm font-semibold text-white transition-all hover:border-[#d5e5a9] hover:text-[#d5e5a9]"
                            >
                                Bulk Order Enquiry
                                <ArrowUpRight size={17} />
                            </button>

                        </div>
                    </div>

                    {/* Right information card */}
                    <div className="absolute right-[5%] top-[12%] z-20 hidden items-center gap-4 rounded-lg bg-white/95 px-5 py-4 text-[#19382c] shadow-xl backdrop-blur-sm md:flex">
                        <Leaf size={28} strokeWidth={1.5} />

                        <div>
                            <strong className="block text-sm font-semibold">
                                Made for a greener future
                            </strong>
                            <span className="mt-1 block text-xs text-[#68756c]">
                                Plant-based packaging solutions
                            </span>
                        </div>
                    </div>

                </div>
            </section>


            <section className="highlight-section section-wrap">
                <div className="highlight-grid">
                    {highlights.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div className="highlight-item" key={item.title}>
                                <Icon size={24} strokeWidth={1.5} />
                                <div>
                                    <strong>{item.title}</strong>
                                    <span>{item.text}</span>
                                </div>
                            </div>
                        );
                    })}

                    <ArrowUpRight
                        className="highlight-arrow"
                        size={24}
                        strokeWidth={1.4}
                    />
                </div>
            </section>

            <section
                id="about-preview"
                className="about-section section-wrap"
            >
                <div className="about-image-wrap">
                    <img
                        src={facilityUrl}
                        alt="Biodegradable packaging manufacturing equipment"
                    />

                    <span className="image-label">
                        Illustrative manufacturing image
                    </span>

                    <div className="image-note">
                        <span>Rooted in India.</span>
                        <strong>Thinking of tomorrow.</strong>
                    </div>
                </div>

                <div className="about-content">
                    <p className="eyebrow">Welcome to Svaas</p>

                    <h2>
                        A small change.
                        <br />
                        A lasting difference.
                    </h2>

                    <p>
                        At Svaas Bio Industries LLP, we believe packaging should
                        protect more than what’s inside. It should protect the
                        world we share.
                    </p>

                    <p>
                        Established in 2025 in Vijayawada, we make biodegradable
                        bags that bring together everyday strength and
                        environmental responsibility.
                    </p>

                    <ul className="check-list">
                        <li>
                            <Check size={16} />
                            Thoughtfully selected plant-based materials
                        </li>
                        <li>
                            <Check size={16} />
                            Manufacturing focused on consistency and quality
                        </li>
                        <li>
                            <Check size={16} />
                            Responsive support for your business
                        </li>
                    </ul>

                    <a className="text-link" href="#about">
                        Get to know Svaas
                        <ArrowUpRight size={16} />
                    </a>
                </div>
            </section>

            <section
                id="why-choose-us"
                className="why-section section-wrap"
            >
                <div className="section-heading">
                    <p className="eyebrow">Why choose us</p>
                    <h2>Why Choose Svaas Bio Industries?</h2>
                    <p>
                        We provide sustainable alternatives without compromising
                        on quality or functionality.
                    </p>
                </div>

                <div className="advantages-grid">
                    {advantages.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                className="advantage-card"
                                key={item.title}
                            >
                                <div className="icon-disc">
                                    <Icon size={23} strokeWidth={1.5} />
                                </div>

                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section className="mission-section section-wrap">
                <div className="mission-heading">
                    <p className="eyebrow">
                        <Leaf size={19} />
                        Our mission
                    </p>
                </div>

                <div className="mission-grid">
                    <div className="mission-copy">
                        <h2>A Greener Planet, One Bag at a Time</h2>

                        <p>
                            In a world dealing with plastic pollution, Svaas Bio
                            Industries LLP emerges as a force for change. We
                            manufacture high-quality, certified biodegradable bags
                            that offer sustainable alternatives for everyday needs.
                        </p>

                        <p>
                            We believe a greener planet is possible. Using advanced
                            manufacturing and premium materials, we create
                            biodegradable bags that are durable, functional, and
                            fully compostable.
                        </p>

                        <button className="button" onClick={onOpenQuote}>
                            Learn More About Us
                            <ArrowUpRight size={17} />
                        </button>
                    </div>

                    <div className="established-card">
                        <span>Established</span>
                        <strong>2025</strong>
                        <p>
                            Founded January 24, 2025, with a vision for sustainable
                            innovation.
                        </p>
                    </div>
                </div>
            </section>

            <section id="products" className="products-section section-wrap">
                <div className="products-intro section-heading">
                    <p className="eyebrow">Our product range</p>
                    <h2>Explore Our Products</h2>
                    <p>
                        Discover our complete range of eco-friendly biodegradable
                        packaging products. Sustainable, durable and quality solutions
                        designed for your everyday business needs.
                    </p>
                </div>

                <div className="products-grid">
                    {products.map((product) => (
                        <article className="product-card" key={product.id}>
                            <div className="relative flex h-[245px] items-center justify-center overflow-hidden bg-[#f1f2ed]">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    loading="lazy"
                                    className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                                />

                                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#17623f]">
                                    {product.category}
                                </span>
                            </div>

                            <div className="product-card-content">
                                <p className="mb-2 text-[10px] font-semibold tracking-[1.5px] text-[#8b9a8e]">
                                    {product.collection}
                                </p>

                                <h3>{product.name}</h3>

                                <p className="mt-3 text-xl font-semibold text-[#17623f]">
                                    ₹{product.price.toFixed(2)}
                                </p>

                                <p className="mt-3 text-sm leading-6 text-[#68756c]">
                                    {product.description}
                                </p>

                                <button
                                    className="product-inquire"
                                    onClick={onOpenQuote}
                                >
                                    Enquire Now
                                    <ArrowUpRight size={16} />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-10 text-center">
                    <a
                        href="#products"
                        onClick={(event) => {
                            event.preventDefault();
                            window.location.hash = '#products';
                        }}
                        className="inline-flex items-center gap-2 rounded-md bg-[#17623f] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#10482e]"
                    >
                        Explore All Products
                        <ArrowUpRight size={17} />
                    </a>
                </div>
            </section>

            <section className="categories-section section-wrap">
                <div className="section-heading">
                    <p className="eyebrow">Our product categories</p>
                    <h2>Solutions for every application.</h2>
                    <p>
                        Comprehensive biodegradable solutions designed for
                        various applications and industries.
                    </p>
                </div>

                <div className="categories-grid">
                    {productCategories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <article
                                className="category-card"
                                key={category.title}
                            >
                                <div className="category-icon">
                                    <Icon size={24} strokeWidth={1.5} />
                                </div>

                                <h3>{category.title}</h3>
                                <p>{category.description}</p>

                                <span className="feature-label">
                                    Key features:
                                </span>

                                <ul>
                                    {category.features.map((feature) => (
                                        <li key={feature}>
                                            <Check size={14} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section className="process-section section-wrap">
                <div className="section-heading">
                    <p className="eyebrow">Our manufacturing process</p>
                    <h2>Made with care at every step.</h2>
                    <p>
                        We utilize advanced manufacturing processes and
                        state-of-the-art materials to ensure our products meet
                        the highest standards of quality and sustainability.
                    </p>
                </div>

                <div className="process-grid">
                    {processSteps.map((step) => (
                        <article className="process-step" key={step.number}>
                            <span className="process-number">
                                {step.number}
                            </span>
                            <h3>{step.title}</h3>
                            <p>{step.text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="switch-section section-wrap">
                <div>
                    <p className="eyebrow light-eyebrow">
                        Make the better choice
                    </p>

                    <h2>
                        Ready to Switch to
                        <br />
                        <em>Sustainable Packaging?</em>
                    </h2>

                    <p>
                        Join the growing number of businesses and individuals
                        choosing biodegradable alternatives. Contact us today to
                        learn more about our products and pricing.
                    </p>
                </div>

                <div className="switch-actions">
                    <a
                        className="button button-light"
                        href="tel:+917569929196"
                    >
                        Call Us Now
                        <Phone size={16} />
                    </a>

                    <button
                        className="button switch-outline"
                        onClick={onOpenQuote}
                    >
                        Get Quote
                        <ArrowUpRight size={17} />
                    </button>
                </div>
            </section>

            <section className="partner-section section-wrap">
                <div className="section-heading">
                    <p className="eyebrow">
                        Good for your business. Kinder to the planet.
                    </p>

                    <h2>
                        Practical packaging solutions.
                        <br />
                        A partner who understands your needs.
                    </h2>
                </div>

                <div className="values-grid">
                    {values.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article key={item.title}>
                                <Icon size={24} strokeWidth={1.5} />
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section id="contact" className="contact-section section-wrap">
                <div className="contact-panel">
                    <p className="eyebrow light-eyebrow">
                        Let’s make a better choice
                    </p>

                    <h2>
                        Your next step towards
                        <br />
                        <em>better packaging</em> starts here.
                    </h2>

                    <p>
                        Tell us what you need and our team will help you find a
                        responsible solution that fits.
                    </p>

                    <button
                        className="button button-light"
                        onClick={onOpenQuote}
                    >
                        Start a conversation
                        <ArrowUpRight size={17} />
                    </button>
                </div>
            </section>
        </>
    );
}

export default HomePage;
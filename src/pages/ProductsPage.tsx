
import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    ChevronRight,
    Leaf,
    Minus,
    Plus,
    Search,
    ShoppingBag,
} from 'lucide-react';

interface ProductsPageProps {
    onOpenQuote: () => void;
}

interface Product {
    id: number;
    name: string;
    price: number;
    collection: string;
    description: string;
    image: string;
    category: 'Packaging' | 'Flooring';
    sizes?: string[];
}

const products: Product[] = [
    {
        id: 1,
        name: 'Grocery Bag',
        price: 150,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Svaas Bio Industries LLP offers eco-friendly Grocery Bags made from sustainable, biodegradable materials. Designed for strength, durability, and convenience, these bags are ideal for carrying groceries, fruits, vegetables, and daily essentials while supporting a cleaner and greener environment.',
        category: 'Packaging',
        image: '/images/svaas-grocery-bag.png',
        sizes: [
            '10x12 Per KG',
            '8x10 Per KG',
            '10x15 Per KG',
            '11x17 Per KG',
            '13x20 Per KG',
            '16x25 Per KG',
        ],
    },
    {
        id: 2,
        name: 'Carry Bag (T-Shirt Bag)',
        price: 150,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Svaas Bio Industries LLP offers eco-friendly Carry Bags (T-Shirt Bags) made from sustainable, biodegradable materials. Designed for convenience, durability, and everyday use, these bags are ideal for shopping, retail packaging, and carrying essentials while promoting a greener environment.',
        category: 'Packaging',
        image: '/images/svaas-carry-bag.png',
        sizes: [
            '9x13 Per KG',
            '10x14 Per KG',
            '13x16 Per KG',
            '16x20 Per KG',
            '16x25 Per KG',
            '20x24 Per KG',
            '24x30 Per KG',
        ],
    },
    {
        id: 3,
        name: 'Sandstone Terrazzo Flex Vinyl Sheet',
        price: 52,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'A seamless flexible vinyl sheet flooring inspired by modern Venetian terrazzo, embedded with fine stone speckles for hygienic, low-maintenance healthcare and hospitality spaces.',
        category: 'Flooring',
        image: '/images/svaas-sandstone-terrazzo-vinyl.png',
    },
    {
        id: 4,
        name: 'Charcoal Basalt Matte LVT',
        price: 79,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Deep charcoal basalt stone texture engineered for intense commercial foot traffic, featuring an IXPE acoustic underlayment and stain-resistant matte topcoat.',
        category: 'Flooring',
        image: '/images/svaas-charcoal-basalt-lvt.png',
    },
    {
        id: 5,
        name: 'Honey Natural Grain Oak Plank',
        price: 58,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Warm honey-toned oak vinyl planks featuring embossed-in-register wood grain that offers organic warmth and slip-resistant comfort underfoot for homes and boutique hotels.',
        category: 'Flooring',
        image: '/images/svaas-honey-oak-plank.png',
    },
    {
        id: 6,
        name: 'Calacatta Gold Waterproof SPC Tile',
        price: 89,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Highlighting subtle warm metallic bronze and gold veining, this 100% waterproof SPC tile combines opulent marble aesthetic with commercial-grade scratch resistance.',
        category: 'Flooring',
        image: '/images/svaas-calacatta-gold-spc.png',
    },
    {
        id: 7,
        name: 'Raw Industrial Concrete Vinyl Tile',
        price: 62,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Delivering a smooth troweled concrete aesthetic with a durable 20-mil wear layer, these large-format vinyl tiles bring refined urban minimalism to modern retail and office interiors.',
        category: 'Flooring',
        image: '/images/svaas-raw-industrial-concrete.png',
    },
];

interface EnquiryForm {
    name: string;
    company: string;
    phone: string;
    email: string;
    quantity: string;
    requirements: string;
    consent: boolean;
}

function ProductsPage({ onOpenQuote }: ProductsPageProps) {
    const [search, setSearch] = useState('');
    const [selectedProduct, setSelectedProduct] =
        useState<Product | null>(null);

    const [selectedSize, setSelectedSize] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [cartCount, setCartCount] = useState(0);
    const [cartMessage, setCartMessage] = useState('');

    const [enquiry, setEnquiry] = useState<EnquiryForm>({
        name: '',
        company: '',
        phone: '',
        email: '',
        quantity: '1',
        requirements: '',
        consent: false,
    });

    const filteredProducts = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return products;

        return products.filter(
            (product) =>
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query)
        );
    }, [search]);

    const formatPrice = (price: number) =>
        `₹${price.toFixed(2)}`;

    const totalPrice = selectedProduct
        ? selectedProduct.price * quantity
        : 0;

    const exploreCollection = () => {
        document
            .getElementById('product-collection')
            ?.scrollIntoView({ behavior: 'smooth' });
    };

    const openProduct = (product: Product) => {
        setSelectedProduct(product);

        // Safely get the first size if the product has sizes.
        setSelectedSize(product.sizes?.[0] ?? '');

        setQuantity(1);
        setCartMessage('');

        setEnquiry({
            name: '',
            company: '',
            phone: '',
            email: '',
            quantity: '1',
            requirements: '',
            consent: false,
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const closeProduct = () => {
        setSelectedProduct(null);
        setCartMessage('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const addToCart = () => {
        if (!selectedProduct) return;

        setCartCount((previous) => previous + quantity);

        setCartMessage(
            `${selectedProduct.name} added to your local cart. Cart quantity: ${cartCount + quantity}.`
        );
    };

    const buyNow = () => {
        if (!selectedProduct) return;

        setCartMessage(
            'Your product is ready. Online checkout is not connected yet. Please contact our team to complete your purchase.'
        );
    };

    const handleEnquirySubmit = (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (!selectedProduct) return;

        if (!enquiry.consent) {
            setCartMessage(
                'Please agree to be contacted before sending your enquiry.'
            );
            return;
        }

        const subject = `Product Enquiry - ${selectedProduct.name}`;

        const body = `
Product: ${selectedProduct.name}
Category: ${selectedProduct.category}
Price: ${formatPrice(selectedProduct.price)}
Size: ${selectedSize || 'Not applicable'}
Quantity: ${enquiry.quantity}

Customer Name: ${enquiry.name}
Company Name: ${enquiry.company}
Phone: ${enquiry.phone}
Email: ${enquiry.email}

Requirements:
${enquiry.requirements}
        `;

        const mailto =
            `mailto:srisvaasbioindustries@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.location.href = mailto;
    };

    return (
        <div className="min-h-screen bg-[#fafaf7] text-[#19382c]">

            {selectedProduct ? (
                <>
                    {/* Product Breadcrumb */}
                    <div className="mx-auto max-w-[1440px] px-5 pt-7 sm:px-10 lg:px-16">
                        <div className="flex flex-wrap items-center gap-2 text-sm text-[#7b837d]">
                            <button
                                onClick={closeProduct}
                                className="hover:text-[#17623f]"
                            >
                                Home
                            </button>

                            <ChevronRight size={15} />

                            <button
                                onClick={closeProduct}
                                className="hover:text-[#17623f]"
                            >
                                Products
                            </button>

                            <ChevronRight size={15} />

                            <span className="font-medium text-[#19382c]">
                                {selectedProduct.name}
                            </span>
                        </div>
                    </div>

                    {/* Product Details */}
                    <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-10 lg:px-16 lg:py-16">

                        <button
                            onClick={closeProduct}
                            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#17623f] hover:text-[#10482e]"
                        >
                            <ArrowLeft size={17} />
                            Back to Products
                        </button>

                        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">

                            {/* Product Image */}
                            <div className="flex min-h-[350px] items-center justify-center overflow-hidden rounded-xl bg-[#f0f1ec] p-6 sm:min-h-[520px]">
                                <img
                                    src={selectedProduct.image}
                                    alt={selectedProduct.name}
                                    className="max-h-[500px] w-full object-contain"
                                />
                            </div>

                            {/* Product Information */}
                            <div className="flex flex-col justify-center">

                                <p className="mb-4 text-xs font-semibold tracking-[1.5px] text-[#8b9a8e]">
                                    {selectedProduct.collection}
                                </p>

                                <span className="mb-4 w-fit rounded-full bg-[#edf3ed] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#17623f]">
                                    {selectedProduct.category}
                                </span>

                                <h1 className="text-3xl font-semibold leading-tight text-[#19382c] sm:text-4xl">
                                    {selectedProduct.name}
                                </h1>

                                <p className="mt-5 text-3xl font-semibold text-[#17623f]">
                                    {formatPrice(selectedProduct.price)}
                                </p>

                                <p className="mt-6 text-base leading-8 text-[#68756c]">
                                    {selectedProduct.description}
                                </p>

                                {/* Packaging Size Selection */}
                                {selectedProduct.category === 'Packaging' &&
                                    (selectedProduct.sizes ?? []).length > 0 && (
                                        <div className="mt-8">
                                            <label className="mb-3 block text-sm font-semibold">
                                                Size
                                            </label>

                                            <select
                                                value={selectedSize}
                                                onChange={(event) =>
                                                    setSelectedSize(event.target.value)
                                                }
                                                className="h-12 w-full rounded border border-[#dfe5dc] bg-white px-4 text-sm outline-none focus:border-[#17623f]"
                                            >
                                                {(selectedProduct.sizes ?? []).map(
                                                    (size) => (
                                                        <option
                                                            key={size}
                                                            value={size}
                                                        >
                                                            {size}
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </div>
                                    )}

                                {/* Flooring Product Information */}
                                {selectedProduct.category === 'Flooring' && (
                                    <div className="mt-8 rounded-lg bg-[#f0f5ef] p-4">
                                        <p className="text-sm font-semibold text-[#19382c]">
                                            {selectedProduct.name}
                                        </p>

                                        <p className="mt-1 text-xs leading-6 text-[#68756c]">
                                            Contact our team for product specifications and quantity requirements.
                                        </p>
                                    </div>
                                )}

                                {/* Quantity */}
                                <div className="mt-8">
                                    <label className="mb-3 block text-sm font-semibold">
                                        Quantity
                                    </label>

                                    <div className="flex h-12 w-fit items-center overflow-hidden rounded border border-[#dfe5dc] bg-white">
                                        <button
                                            type="button"
                                            aria-label="Decrease quantity"
                                            onClick={() => {
                                                const next = Math.max(1, quantity - 1);
                                                setQuantity(next);
                                                setEnquiry((previous) => ({
                                                    ...previous,
                                                    quantity: String(next),
                                                }));
                                            }}
                                            className="flex h-full w-12 items-center justify-center hover:bg-[#edf3ed]"
                                        >
                                            <Minus size={17} />
                                        </button>

                                        <span className="flex w-14 justify-center font-semibold">
                                            {quantity}
                                        </span>

                                        <button
                                            type="button"
                                            aria-label="Increase quantity"
                                            onClick={() => {
                                                const next = quantity + 1;
                                                setQuantity(next);
                                                setEnquiry((previous) => ({
                                                    ...previous,
                                                    quantity: String(next),
                                                }));
                                            }}
                                            className="flex h-full w-12 items-center justify-center hover:bg-[#edf3ed]"
                                        >
                                            <Plus size={17} />
                                        </button>
                                    </div>
                                </div>

                                {/* Total */}
                                <div className="mt-7 flex items-center justify-between border-t border-[#e3e8e0] pt-5">
                                    <span className="text-base font-semibold">
                                        Total
                                    </span>

                                    <span className="text-2xl font-semibold text-[#17623f]">
                                        {formatPrice(totalPrice)}
                                    </span>
                                </div>

                                {/* Cart and Buy Buttons */}
                                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">

                                    <button
                                        onClick={addToCart}
                                        className="inline-flex items-center justify-center gap-2 rounded bg-[#17623f] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#10482e]"
                                    >
                                        <ShoppingBag size={18} />
                                        Add to Cart
                                    </button>

                                    <button
                                        onClick={buyNow}
                                        className="inline-flex items-center justify-center gap-2 rounded border border-[#17623f] px-5 py-4 text-sm font-semibold text-[#17623f] transition hover:bg-[#edf3ed]"
                                    >
                                        Buy Now
                                        <ArrowUpRight size={17} />
                                    </button>

                                </div>

                                {/* Cart Feedback */}
                                {cartMessage && (
                                    <div className="mt-5 rounded-lg border border-[#dce8df] bg-[#f0f5ef] p-4 text-sm leading-6 text-[#17623f]">
                                        {cartMessage}
                                    </div>
                                )}

                                <div className="mt-6 flex items-center gap-2 text-sm text-[#68756c]">
                                    <ShoppingBag size={17} />
                                    Cart items: {cartCount}
                                </div>

                                {/* Enquire Button */}
                                <button
                                    onClick={() => {
                                        document
                                            .getElementById('product-enquiry')
                                            ?.scrollIntoView({
                                                behavior: 'smooth',
                                            });
                                    }}
                                    className="mt-6 flex w-full items-center justify-center gap-2 rounded border border-[#dfe5dc] py-4 text-sm font-semibold text-[#17623f] transition hover:bg-[#edf3ed]"
                                >
                                    Enquire Now
                                    <ArrowUpRight size={17} />
                                </button>

                                <p className="mt-5 text-center text-xs text-[#8b9a8e]">
                                    Secure checkout through the connected store
                                </p>

                                <p className="mt-3 text-center text-xs leading-6 text-[#8b9a8e]">
                                    Packaging enquiries are separate from this flooring catalogue.
                                </p>

                            </div>
                        </div>
                    </section>

                    {/* Payment and Prices */}
                    <section className="bg-[#f0f5ef] px-5 py-12 sm:px-10 lg:px-16">
                        <div className="mx-auto max-w-[1100px] text-center">
                            <p className="text-xs font-semibold uppercase tracking-[2px] text-[#17623f]">
                                Payment and Prices
                            </p>

                            <h2 className="mt-3 text-2xl font-semibold">
                                For Payment And Prices
                            </h2>

                            <p className="mt-4 text-sm leading-8 text-[#68756c]">
                                Contact us at{' '}
                                <a
                                    href="tel:+917569929196"
                                    className="font-semibold text-[#17623f]"
                                >
                                    +91 75699 29196
                                </a>
                                {' '}or{' '}
                                <a
                                    href="tel:+919791013648"
                                    className="font-semibold text-[#17623f]"
                                >
                                    +91 97910 13648
                                </a>
                            </p>

                            <p className="text-sm text-[#68756c]">
                                Email:{' '}
                                <a
                                    href="mailto:srisvaasbioindustries@gmail.com"
                                    className="font-semibold text-[#17623f]"
                                >
                                    srisvaasbioindustries@gmail.com
                                </a>
                            </p>
                        </div>
                    </section>

                    {/* Product Enquiry Form */}
                    <section
                        id="product-enquiry"
                        className="mx-auto max-w-[1000px] scroll-mt-8 px-5 py-16 sm:px-10 lg:py-20"
                    >
                        <div className="mb-10 text-center">
                            <p className="text-xs font-semibold uppercase tracking-[2px] text-[#17623f]">
                                Let’s talk requirements
                            </p>

                            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                                Enquire about this product
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-[#68756c]">
                                Share your requirements and our team will get back to you.
                            </p>

                            <p className="mt-3 text-sm font-semibold text-[#17623f]">
                                {selectedProduct.name}
                            </p>
                        </div>

                        <form
                            onSubmit={handleEnquirySubmit}
                            className="rounded-xl border border-[#e3e8e0] bg-white p-6 shadow-sm sm:p-10"
                        >
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                                <label className="text-sm font-semibold">
                                    Your name *
                                    <input
                                        required
                                        value={enquiry.name}
                                        onChange={(event) =>
                                            setEnquiry({
                                                ...enquiry,
                                                name: event.target.value,
                                            })
                                        }
                                        placeholder="Your full name"
                                        className="mt-2 h-12 w-full rounded border border-[#dfe5dc] px-4 font-normal outline-none focus:border-[#17623f]"
                                    />
                                </label>

                                <label className="text-sm font-semibold">
                                    Company name
                                    <input
                                        value={enquiry.company}
                                        onChange={(event) =>
                                            setEnquiry({
                                                ...enquiry,
                                                company: event.target.value,
                                            })
                                        }
                                        placeholder="Your company name"
                                        className="mt-2 h-12 w-full rounded border border-[#dfe5dc] px-4 font-normal outline-none focus:border-[#17623f]"
                                    />
                                </label>

                                <label className="text-sm font-semibold">
                                    Phone number *
                                    <input
                                        required
                                        type="tel"
                                        value={enquiry.phone}
                                        onChange={(event) =>
                                            setEnquiry({
                                                ...enquiry,
                                                phone: event.target.value,
                                            })
                                        }
                                        placeholder="Your phone number"
                                        className="mt-2 h-12 w-full rounded border border-[#dfe5dc] px-4 font-normal outline-none focus:border-[#17623f]"
                                    />
                                </label>

                                <label className="text-sm font-semibold">
                                    Email address *
                                    <input
                                        required
                                        type="email"
                                        value={enquiry.email}
                                        onChange={(event) =>
                                            setEnquiry({
                                                ...enquiry,
                                                email: event.target.value,
                                            })
                                        }
                                        placeholder="Your email address"
                                        className="mt-2 h-12 w-full rounded border border-[#dfe5dc] px-4 font-normal outline-none focus:border-[#17623f]"
                                    />
                                </label>

                                {/* Size Field - Only for Packaging */}
                                {(selectedProduct.sizes ?? []).length > 0 && (
                                    <label className="text-sm font-semibold">
                                        Required size / weight
                                        <select
                                            value={selectedSize}
                                            onChange={(event) =>
                                                setSelectedSize(event.target.value)
                                            }
                                            className="mt-2 h-12 w-full rounded border border-[#dfe5dc] bg-white px-4 font-normal outline-none focus:border-[#17623f]"
                                        >
                                            {(selectedProduct.sizes ?? []).map(
                                                (size) => (
                                                    <option
                                                        key={size}
                                                        value={size}
                                                    >
                                                        {size}
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    </label>
                                )}

                                <label className="text-sm font-semibold">
                                    Required quantity *
                                    <input
                                        required
                                        type="number"
                                        min="1"
                                        value={enquiry.quantity}
                                        onChange={(event) => {
                                            const value = event.target.value;
                                            setEnquiry({
                                                ...enquiry,
                                                quantity: value,
                                            });

                                            const parsed = Number(value);
                                            if (parsed >= 1) {
                                                setQuantity(parsed);
                                            }
                                        }}
                                        className="mt-2 h-12 w-full rounded border border-[#dfe5dc] px-4 font-normal outline-none focus:border-[#17623f]"
                                    />
                                </label>

                            </div>

                            <label className="mt-6 block text-sm font-semibold">
                                Your requirements *
                                <textarea
                                    required
                                    rows={5}
                                    value={enquiry.requirements}
                                    onChange={(event) =>
                                        setEnquiry({
                                            ...enquiry,
                                            requirements: event.target.value,
                                        })
                                    }
                                    placeholder="Tell us about your application, packaging and delivery requirements..."
                                    className="mt-2 w-full rounded border border-[#dfe5dc] p-4 font-normal outline-none focus:border-[#17623f]"
                                />
                            </label>

                            <label className="mt-6 flex items-start gap-3 text-sm leading-6 text-[#68756c]">
                                <input
                                    type="checkbox"
                                    checked={enquiry.consent}
                                    onChange={(event) =>
                                        setEnquiry({
                                            ...enquiry,
                                            consent: event.target.checked,
                                        })
                                    }
                                    className="mt-1 h-4 w-4 accent-[#17623f]"
                                />
                                I agree to be contacted about this enquiry.
                            </label>

                            {cartMessage && (
                                <p className="mt-4 text-sm text-[#17623f]">
                                    {cartMessage}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded bg-[#17623f] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#10482e]"
                            >
                                Send Enquiry
                                <ArrowUpRight size={17} />
                            </button>

                            <p className="mt-4 text-center text-xs text-[#8b9a8e]">
                                Your email application will open with the enquiry details ready to send.
                            </p>
                        </form>
                    </section>
                </>
            ) : (
                <>
                    {/* Breadcrumb */}
                    <div className="mx-auto max-w-[1440px] px-5 pt-7 sm:px-10 lg:px-16">
                        <div className="flex items-center gap-2 text-sm text-[#7b837d]">
                            <a href="#home" className="hover:text-[#17623f]">
                                Home
                            </a>

                            <ChevronRight size={15} />

                            <span className="font-medium text-[#19382c]">
                                Our Products
                            </span>
                        </div>
                    </div>

                    {/* Products Hero */}
                    <section className="w-full bg-[#edf3ed]">
                        <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-12 sm:px-10 lg:px-16 lg:pb-20 lg:pt-16">
                            <div className="max-w-[780px]">

                                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#dce8df] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#17623f]">
                                    <Leaf size={15} />
                                    Sustainable product collection
                                </div>

                                <h1 className="text-4xl font-semibold leading-tight tracking-tight text-[#19382c] sm:text-5xl lg:text-6xl">
                                    Our Products
                                </h1>

                                <h2 className="mt-5 text-xl font-medium text-[#55705e] sm:text-2xl">
                                    Explore. Choose. Make a difference.
                                </h2>

                                <p className="mt-5 max-w-[650px] text-base leading-8 text-[#68756c] sm:text-lg">
                                    Browse our product collection or speak with our team
                                    about sustainable packaging and bulk requirements.
                                </p>

                                <button
                                    onClick={exploreCollection}
                                    className="mt-8 inline-flex h-12 items-center gap-3 rounded bg-[#17623f] px-7 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#10482e]"
                                >
                                    EXPLORE THE COLLECTION
                                    <ArrowUpRight size={17} />
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Product Collection */}
                    <section
                        id="product-collection"
                        className="mx-auto max-w-[1440px] scroll-mt-8 px-5 pb-20 pt-12 sm:px-10 lg:px-16"
                    >
                        <div className="mb-9 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                            <div>
                                <p className="mb-3 text-xs font-semibold uppercase tracking-[2px] text-[#8b9a8e]">
                                    Explore our catalogue
                                </p>

                                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                    Products for your next project.
                                </h2>
                            </div>

                            <div className="relative w-full lg:max-w-[340px]">
                                <Search
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#87938a]"
                                />

                                <input
                                    type="search"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                    placeholder="Search products"
                                    className="h-12 w-full rounded border border-[#e3e8e2] bg-white pl-12 pr-4 text-sm outline-none focus:border-[#17623f] focus:ring-2 focus:ring-[#17623f]/10"
                                />
                            </div>
                        </div>

                        {/* Catalogue Information */}
                        <div className="mb-9 flex flex-col gap-6 rounded-lg border border-[#e0e8df] bg-[#f0f5ef] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#17623f]">
                                    <ShoppingBag size={23} />
                                </div>

                                <div>
                                    <p className="mb-1 text-sm font-semibold">
                                        Bright Panda · Connected catalogue
                                    </p>

                                    <p className="max-w-[680px] text-sm leading-7 text-[#68756c]">
                                        Explore the listed products. For Svaas biodegradable
                                        packaging enquiries, product specifications and bulk
                                        requirements, contact our team.
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={onOpenQuote}
                                className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded bg-[#17623f] px-5 py-3 text-sm font-semibold text-white hover:bg-[#10482e] sm:self-center"
                            >
                                Enquire about packaging
                                <ArrowUpRight size={16} />
                            </button>
                        </div>

                        {/* Product Count */}
                        <div className="mb-6 flex items-center justify-between border-b border-[#e8ebe5] pb-4">
                            <p className="text-sm text-[#68756c]">
                                Showing{' '}
                                <span className="font-semibold text-[#19382c]">
                                    {filteredProducts.length}
                                </span>{' '}
                                products
                            </p>

                            {search && (
                                <button
                                    onClick={() => setSearch('')}
                                    className="text-sm font-medium text-[#17623f] hover:underline"
                                >
                                    Clear search
                                </button>
                            )}
                        </div>

                        {/* Product Cards */}
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {filteredProducts.map((product) => (
                                    <article
                                        key={product.id}
                                        className="group overflow-hidden rounded-lg border border-[#e9ebe6] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#cddbcc] hover:shadow-lg"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => openProduct(product)}
                                            className="block w-full text-left"
                                        >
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

                                            <div className="p-5">
                                                <p className="mb-3 text-[10px] font-semibold tracking-[1.5px] text-[#8b9a8e]">
                                                    {product.collection}
                                                </p>

                                                <h3 className="min-h-[48px] text-lg font-semibold leading-6 text-[#19382c]">
                                                    {product.name}
                                                </h3>

                                                <p className="mt-3 text-xl font-semibold text-[#17623f]">
                                                    {formatPrice(product.price)}
                                                </p>

                                                <div className="mt-5 flex w-full items-center justify-between border-t border-[#edf0eb] pt-4 text-sm font-semibold text-[#17623f]">
                                                    View product
                                                    <ArrowUpRight size={17} />
                                                </div>
                                            </div>
                                        </button>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-lg border border-dashed border-[#dce4dc] bg-white py-16 text-center">
                                <Search
                                    size={30}
                                    className="mx-auto mb-4 text-[#9aa79d]"
                                />

                                <h3 className="text-lg font-semibold">
                                    No products found
                                </h3>

                                <p className="mt-2 text-sm text-[#68756c]">
                                    Try searching with a different product name.
                                </p>
                            </div>
                        )}
                    </section>

                    {/* Enquiry Banner */}
                    <section className="bg-[#153e2d] px-5 py-16 text-white sm:px-10 lg:px-16">
                        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                            <div>
                                <p className="mb-3 text-xs font-semibold uppercase tracking-[2px] text-[#c4d7bd]">
                                    Need something specific?
                                </p>

                                <h2 className="max-w-[650px] text-3xl font-semibold leading-tight sm:text-4xl">
                                    Let's find the right solution for your business.
                                </h2>

                                <p className="mt-4 max-w-[550px] text-sm leading-7 text-[#d4dfd4]">
                                    Talk to our team about biodegradable packaging,
                                    product sizes, specifications and bulk orders.
                                </p>
                            </div>

                            <button
                                onClick={onOpenQuote}
                                className="inline-flex shrink-0 items-center gap-3 rounded bg-white px-7 py-4 text-sm font-semibold text-[#17623f] hover:bg-[#eaf1e9]"
                            >
                                Contact our team
                                <ArrowRight size={17} />
                            </button>
                        </div>
                    </section>
                </>
            )}
        </div>
    );
}

export default ProductsPage;

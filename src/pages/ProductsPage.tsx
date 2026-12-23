
import { useMemo, useState } from 'react';
import {
    ArrowRight,
    ArrowUpRight,
    ChevronRight,
    Leaf,
    Search,
    ShoppingBag,
    X,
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
}

const products: Product[] = [
    {
        id: 1,
        name: 'Grocery Bag',
        price: 150,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Eco-friendly biodegradable grocery bags for everyday shopping and sustainable packaging requirements.',
        category: 'Packaging',
        image: '/images/svaas-grocery-bag.png',
    },
    {
        id: 2,
        name: 'Carry Bag (T-Shirt Bag) Eco Friendly',
        price: 150,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Biodegradable and compostable T-shirt carry bags with Svaas eco-friendly branding.',
        category: 'Packaging',
        image: '/images/svaas-carry-bag.png',
    },
    {
        id: 3,
        name: 'Sandstone Terrazzo Flex Vinyl Sheet',
        price: 52,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Sandstone terrazzo-inspired flexible vinyl flooring with a natural stone appearance.',
        category: 'Flooring',
        image: '/images/svaas-sandstone-terrazzo-vinyl.png',
    },
    {
        id: 4,
        name: 'Charcoal Basalt Matte LVT',
        price: 79,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Modern charcoal basalt-inspired matte luxury vinyl tile.',
        category: 'Flooring',
        image: '/images/svaas-charcoal-basalt-lvt.png',
    },
    {
        id: 5,
        name: 'Honey Natural Grain Oak Plank',
        price: 58,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Natural honey oak grain-inspired plank flooring.',
        category: 'Flooring',
        image: '/images/svaas-honey-oak-plank.png',
    },
    {
        id: 6,
        name: 'Calacatta Gold Waterproof SPC Tile',
        price: 89,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Elegant Calacatta gold-inspired waterproof SPC flooring.',
        category: 'Flooring',
        image: '/images/svaas-calacatta-gold-spc.png',
    },
    {
        id: 7,
        name: 'Raw Industrial Concrete Vinyl Tile',
        price: 62,
        collection: 'SVAAS BIO INDUSTRIES LLP',
        description:
            'Industrial concrete-inspired vinyl flooring tile.',
        category: 'Flooring',
        image: '/images/svaas-raw-industrial-concrete.png',
    },
];

function ProductsPage({ onOpenQuote }: ProductsPageProps) {
    const [search, setSearch] = useState('');
    const [selectedProduct, setSelectedProduct] =
        useState<Product | null>(null);

    const filteredProducts = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return products;

        return products.filter((product) =>
            product.name.toLowerCase().includes(query)
        );
    }, [search]);

    const formatPrice = (price: number) =>
        `₹${price.toFixed(2)}`;

    const exploreCollection = () => {
        document
            .getElementById('product-collection')
            ?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-[#fafaf7] text-[#19382c]">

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
                className="mx-auto max-w-[1440px] scroll-mt-8 px-5 pb-20 sm:px-10 lg:px-16"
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
                            onChange={(event) => setSearch(event.target.value)}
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

                                    <button
                                        onClick={() => setSelectedProduct(product)}
                                        className="mt-5 flex w-full items-center justify-between border-t border-[#edf0eb] pt-4 text-sm font-semibold text-[#17623f] hover:text-[#0e422c]"
                                    >
                                        View product
                                        <ArrowUpRight size={17} />
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-lg border border-dashed border-[#dce4dc] bg-white py-16 text-center">
                        <Search size={30} className="mx-auto mb-4 text-[#9aa79d]" />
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

            {/* Product Details Popup */}
            {selectedProduct && (
                <div
                    className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setSelectedProduct(null);
                        }
                    }}
                >
                    <div className="relative w-full max-w-[480px] rounded-xl bg-white p-7 shadow-2xl">
                        <button
                            onClick={() => setSelectedProduct(null)}
                            aria-label="Close product details"
                            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#f1f3ef] text-[#19382c] hover:bg-[#e5ebe4]"
                        >
                            <X size={19} />
                        </button>

                        <img
                            src={selectedProduct.image}
                            alt={selectedProduct.name}
                            className="mb-6 h-48 w-full rounded-lg bg-[#f5f5f0] object-contain"
                        />

                        <p className="mb-3 text-xs font-semibold tracking-[1.5px] text-[#8b9a8e]">
                            {selectedProduct.collection}
                        </p>

                        <h2 className="pr-8 text-2xl font-semibold text-[#19382c]">
                            {selectedProduct.name}
                        </h2>

                        <p className="mt-5 text-2xl font-semibold text-[#17623f]">
                            {formatPrice(selectedProduct.price)}
                        </p>

                        <p className="mt-5 text-sm leading-7 text-[#68756c]">
                            {selectedProduct.description}
                        </p>

                        <button
                            onClick={() => {
                                setSelectedProduct(null);
                                onOpenQuote();
                            }}
                            className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded bg-[#17623f] text-sm font-semibold text-white hover:bg-[#10482e]"
                        >
                            Enquire about this product
                            <ArrowUpRight size={17} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProductsPage;

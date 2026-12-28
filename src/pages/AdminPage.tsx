
import { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  ShoppingBag,
  Settings,
  Leaf,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  LogOut,
  Menu,
  Clock,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ArrowRight,
} from 'lucide-react';

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
};

type Enquiry = {
  id: number;
  name: string;
  email: string;
  message: string;
  date: string;
  status: string;
};

type Order = {
  id: string;
  customer: string;
  product: string;
  amount: number;
  date: string;
  payment: string;
  status: string;
};

const ADMIN_EMAIL = 'admin@svaas.com';
const ADMIN_PASSWORD = 'Svaas@123';

const initialProducts: Product[] = [
  { id: 1, name: 'Carry Bag (W-Cut)', category: 'Packaging', price: 150, image: '/images/svaas-carry-bag.png', description: 'Eco-friendly W-Cut carry bags.' },
  { id: 2, name: 'Carry Bag (D-Cut Shape)', category: 'Packaging', price: 150, image: '/images/svaas-d-cut-carry-bag.png', description: 'Sustainable D-Cut carry bags.' },
  { id: 3, name: 'Pouches', category: 'Packaging', price: 150, image: '/images/svaas-pouches.png', description: 'Eco-friendly packaging pouches.' },
  { id: 4, name: 'Grocery Bags', category: 'Packaging', price: 150, image: '/images/svaas-grocery-bag.png', description: 'Reusable grocery bags.' },
  { id: 5, name: 'Garbage Bags', category: 'Packaging', price: 150, image: '/images/svaas-garbage-bags.png', description: 'Biodegradable garbage bags.' },
  { id: 6, name: 'Carry Bag (T-Shirt)', category: 'Packaging', price: 150, image: '/images/svaas-d-cut-carry-bag.png', description: 'Eco-friendly T-Shirt carry bags.' },
];

const initialEnquiries: Enquiry[] = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@example.com', message: 'Interested in bulk carry bag orders.', date: '28 Dec 2026', status: 'New' },
  { id: 2, name: 'Priya Enterprises', email: 'priya@example.com', message: 'Please share your product catalogue.', date: '27 Dec 2026', status: 'Contacted' },
];

const initialOrders: Order[] = [
  { id: 'SVAAS-1001', customer: 'Rahul Sharma', product: 'Carry Bag (W-Cut)', amount: 4500, date: '28 Dec 2026', payment: 'Pending', status: 'Processing' },
  { id: 'SVAAS-1002', customer: 'Priya Enterprises', product: 'Grocery Bags', amount: 7500, date: '26 Dec 2026', payment: 'Paid', status: 'Delivered' },
  { id: 'SVAAS-1003', customer: 'Kumar Traders', product: 'Pouches', amount: 3200, date: '25 Dec 2026', payment: 'Paid', status: 'Shipped' },
];

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'enquiries', label: 'Enquiries', icon: MessageSquare },
  { id: 'orders', label: 'Order History', icon: ShoppingBag },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const currency = (amount: number) =>
  `₹${amount.toLocaleString('en-IN')}`;

function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => sessionStorage.getItem('svaas_admin_logged_in') === 'true'
  );

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');

  const [products, setProducts] = useState(initialProducts);
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [orders, setOrders] = useState(initialOrders);

  const [editingProduct, setEditingProduct] =
    useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);

  const [productForm, setProductForm] = useState({
    name: '',
    category: 'Packaging',
    price: '150',
    image: '',
    description: '',
  });

  const [companyName, setCompanyName] = useState(
    'SVAAS BIO INDUSTRIES LLP'
  );
  const [adminEmail, setAdminEmail] = useState(ADMIN_EMAIL);

  const pageTitle =
    menuItems.find((item) => item.id === activePage)?.label ??
    'Dashboard';

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      loginEmail.trim().toLowerCase() === ADMIN_EMAIL &&
      loginPassword === ADMIN_PASSWORD
    ) {
      sessionStorage.setItem('svaas_admin_logged_in', 'true');
      setIsLoggedIn(true);
      setLoginError('');
      setLoginPassword('');
    } else {
      setLoginError('Invalid email or password. Please try again.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('svaas_admin_logged_in');
    setIsLoggedIn(false);
    setActivePage('dashboard');
    setSidebarOpen(false);
    setLoginEmail('');
    setLoginPassword('');
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredEnquiries = enquiries.filter((enquiry) =>
    `${enquiry.name} ${enquiry.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredOrders = orders.filter((order) =>
    `${order.id} ${order.customer} ${order.product}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      category: 'Packaging',
      price: '150',
      image: '',
      description: '',
    });
    setShowProductForm(true);
  };

  const openEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      image: product.image,
      description: product.description,
    });
    setShowProductForm(true);
  };

  const saveProduct = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const updatedProduct: Product = {
      id: editingProduct?.id ?? Date.now(),
      name: productForm.name,
      category: productForm.category,
      price: Number(productForm.price) || 0,
      image: productForm.image,
      description: productForm.description,
    };

    if (editingProduct) {
      setProducts((current) =>
        current.map((product) =>
          product.id === editingProduct.id
            ? updatedProduct
            : product
        )
      );
    } else {
      setProducts((current) => [...current, updatedProduct]);
    }

    setShowProductForm(false);
  };

  const deleteProduct = (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts((current) =>
        current.filter((product) => product.id !== id)
      );
    }
  };

  const updateEnquiryStatus = (id: number, status: string) => {
    setEnquiries((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const updateOrderStatus = (id: string, status: string) => {
    setOrders((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const updatePaymentStatus = (id: string, payment: string) => {
    setOrders((current) =>
      current.map((item) =>
        item.id === id ? { ...item, payment } : item
      )
    );
  };

  const selectPage = (page: string) => {
    setActivePage(page);
    setSearch('');
    setSidebarOpen(false);
  };

  // ADMIN LOGIN PAGE
  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f7f5] px-4 py-10">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#153c30] shadow-lg">
              <Leaf size={42} className="text-white" />
            </div>

            <h1 className="mt-5 text-2xl font-bold tracking-wide text-[#153c30]">
              SVAAS BIO INDUSTRIES
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              ADMINISTRATION PORTAL
            </p>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-xl sm:p-9">
            <div className="mb-7">
              <h2 className="text-2xl font-bold text-slate-800">
                Welcome Back!
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Please sign in to access your admin dashboard.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <label className="block text-sm font-semibold text-slate-700">
                Email Address

                <div className="relative mt-2">
                  <Mail
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="Enter admin email"
                    className="w-full rounded-xl border border-slate-200 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>
              </label>

              <label className="block text-sm font-semibold text-slate-700">
                Password

                <div className="relative mt-2">
                  <LockKeyhole
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full rounded-xl border border-slate-200 py-3.5 pl-11 pr-12 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-700"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </label>

              {loginError && (
                <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#17623f] py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#153c30]"
              >
                Sign In
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="mt-7 border-t border-slate-100 pt-5 text-center">
              <a
                href="/"
                className="text-sm font-medium text-emerald-700 hover:underline"
              >
                ← Back to Website
              </a>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} SVAAS BIO INDUSTRIES LLP. All rights reserved.
          </p>
        </div>
      </div>
    );
  }

  // DASHBOARD
  const renderDashboard = () => (
    <div className="space-y-7">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Welcome back, Admin!
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Here is what's happening with your website.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Total Products', value: products.length, icon: Package, color: 'bg-emerald-50 text-emerald-700' },
          { label: 'Total Enquiries', value: enquiries.length, icon: MessageSquare, color: 'bg-blue-50 text-blue-700' },
          { label: 'Total Orders', value: orders.length, icon: ShoppingBag, color: 'bg-purple-50 text-purple-700' },
          { label: 'Pending Orders', value: orders.filter((o) => o.status !== 'Delivered').length, icon: Clock, color: 'bg-amber-50 text-amber-700' },
        ].map((card) => (
          <div key={card.label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{card.label}</p>
                <h3 className="mt-2 text-3xl font-bold text-slate-800">{card.value}</h3>
              </div>
              <div className={`rounded-xl p-3 ${card.color}`}>
                <card.icon size={23} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="font-bold text-slate-800">Recent Enquiries</h3>
          <div className="mt-5 space-y-4">
            {enquiries.slice(0, 4).map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0">
                <div>
                  <p className="font-medium text-slate-800">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.email}</p>
                </div>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-700">{item.status}</span>
              </div>
            ))}
            {enquiries.length === 0 && <p className="text-sm text-slate-500">No enquiries yet.</p>}
          </div>
          <button onClick={() => selectPage('enquiries')} className="mt-4 text-sm font-semibold text-emerald-700">View all enquiries →</button>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="font-bold text-slate-800">Recent Orders</h3>
          <div className="mt-5 space-y-4">
            {orders.slice(0, 4).map((order) => (
              <div key={order.id} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0">
                <div>
                  <p className="font-medium text-slate-800">{order.id}</p>
                  <p className="text-xs text-slate-500">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-800">{currency(order.amount)}</p>
                  <p className="text-xs text-slate-500">{order.status}</p>
                </div>
              </div>
            ))}
            {orders.length === 0 && <p className="text-sm text-slate-500">No orders yet.</p>}
          </div>
          <button onClick={() => selectPage('orders')} className="mt-4 text-sm font-semibold text-emerald-700">View order history →</button>
        </div>
      </div>
    </div>
  );

  // PRODUCTS
  const renderProducts = () => (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Product Management</h2>
          <p className="text-sm text-slate-500">Add and manage your website products.</p>
        </div>
        <button onClick={openAddProduct} className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
          <Plus size={18} /> Add Product
        </button>
      </div>

      {showProductForm && (
        <form onSubmit={saveProduct} className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-bold text-slate-800">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
            <button type="button" onClick={() => setShowProductForm(false)} aria-label="Close product form"><X size={20} /></button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-slate-600">
              Product Name
              <input required value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-emerald-600" placeholder="Enter product name" />
            </label>

            <label className="text-sm font-medium text-slate-600">
              Category
              <input value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-emerald-600" />
            </label>

            <label className="text-sm font-medium text-slate-600">
              Price (₹)
              <input type="number" min="0" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-emerald-600" />
            </label>

            <label className="text-sm font-medium text-slate-600">
              Image Path
              <input value={productForm.image} onChange={(e) => setProductForm({ ...productForm, image: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-emerald-600" placeholder="/images/product.png" />
            </label>

            <label className="text-sm font-medium text-slate-600 sm:col-span-2">
              Description
              <textarea rows={3} value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-emerald-600" placeholder="Enter product description" />
            </label>
          </div>

          <div className="mt-5 flex gap-3">
            <button type="submit" className="rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white">Save Product</button>
            <button type="button" onClick={() => setShowProductForm(false)} className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm">Cancel</button>
          </div>
        </form>
      )}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filteredProducts.map((product) => (
          <div key={product.id} className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="flex h-48 items-center justify-center bg-[#f1f2ed] p-4">
              {product.image ? <img src={product.image} alt={product.name} className="h-full w-full object-contain" /> : <Package size={45} className="text-slate-300" />}
            </div>
            <div className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">{product.category}</p>
              <h3 className="mt-1 font-bold text-slate-800">{product.name}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-slate-500">{product.description}</p>
              <p className="mt-3 font-bold text-slate-800">{currency(product.price)}</p>
              <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
                <button onClick={() => openEditProduct(product)} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-50 py-2 text-sm font-semibold text-emerald-700"><Pencil size={15} /> Edit</button>
                <button onClick={() => deleteProduct(product.id)} className="flex items-center justify-center rounded-lg bg-red-50 px-4 py-2 text-red-600" aria-label={`Delete ${product.name}`}><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
        {filteredProducts.length === 0 && <p className="text-sm text-slate-500">No products found.</p>}
      </div>
    </div>
  );

  // ENQUIRIES
  const renderEnquiries = () => (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Customer Enquiries</h2>
        <p className="text-sm text-slate-500">View and follow up on customer enquiries.</p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr><th className="px-5 py-4">Customer</th><th className="px-5 py-4">Message</th><th className="px-5 py-4">Date</th><th className="px-5 py-4">Status</th></tr>
          </thead>
          <tbody>
            {filteredEnquiries.map((item) => (
              <tr key={item.id} className="border-t border-slate-100">
                <td className="px-5 py-4"><p className="font-semibold text-slate-800">{item.name}</p><p className="text-xs text-slate-500">{item.email}</p></td>
                <td className="max-w-xs px-5 py-4 text-slate-600">{item.message}</td>
                <td className="px-5 py-4 text-slate-500">{item.date}</td>
                <td className="px-5 py-4">
                  <select value={item.status} onChange={(e) => updateEnquiryStatus(item.id, e.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs outline-none">
                    <option>New</option><option>Contacted</option><option>Resolved</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredEnquiries.length === 0 && <p className="p-6 text-sm text-slate-500">No enquiries found.</p>}
      </div>
    </div>
  );

  // ORDERS
  const renderOrders = () => (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Order History</h2>
        <p className="text-sm text-slate-500">Track customer orders, payments and delivery status.</p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr><th className="px-5 py-4">Order ID</th><th className="px-5 py-4">Customer</th><th className="px-5 py-4">Product</th><th className="px-5 py-4">Amount</th><th className="px-5 py-4">Payment</th><th className="px-5 py-4">Order Status</th></tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id} className="border-t border-slate-100">
                <td className="px-5 py-4 font-semibold text-emerald-700">{order.id}<p className="mt-1 text-xs font-normal text-slate-400">{order.date}</p></td>
                <td className="px-5 py-4 text-slate-700">{order.customer}</td>
                <td className="px-5 py-4 text-slate-600">{order.product}</td>
                <td className="px-5 py-4 font-semibold text-slate-800">{currency(order.amount)}</td>
                <td className="px-5 py-4">
                  <select value={order.payment} onChange={(e) => updatePaymentStatus(order.id, e.target.value)} className="rounded-lg border border-slate-200 px-2 py-2 text-xs">
                    <option>Pending</option><option>Paid</option><option>Refunded</option>
                  </select>
                </td>
                <td className="px-5 py-4">
                  <select value={order.status} onChange={(e) => updateOrderStatus(order.id, e.target.value)} className="rounded-lg border border-slate-200 px-2 py-2 text-xs">
                    <option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredOrders.length === 0 && <p className="p-6 text-sm text-slate-500">No orders found.</p>}
      </div>
    </div>
  );

  // SETTINGS
  const renderSettings = () => (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Settings</h2>
        <p className="text-sm text-slate-500">Manage your basic company and admin details.</p>
      </div>

      <form onSubmit={(event) => { event.preventDefault(); window.alert('Settings updated in this demo.'); }} className="space-y-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div>
          <h3 className="font-bold text-slate-800">Company Details</h3>
          <p className="text-xs text-slate-500">Basic business information.</p>
        </div>
        <label className="block text-sm font-medium text-slate-600">
          Company Name
          <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 outline-none focus:border-emerald-600" />
        </label>

        <div className="border-t border-slate-100 pt-5"><h3 className="font-bold text-slate-800">Admin Profile</h3></div>
        <label className="block text-sm font-medium text-slate-600">
          Admin Email
          <input type="email" value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 outline-none focus:border-emerald-600" />
        </label>

        <button type="submit" className="rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800">Save Settings</button>
      </form>
    </div>
  );

  // ADMIN DASHBOARD LAYOUT
  return (
    <div className="min-h-screen bg-[#f5f7f5] text-slate-800">
      {sidebarOpen && (
        <button aria-label="Close sidebar" onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-30 bg-black/40 lg:hidden" />
      )}

      <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-[#153c30] text-white transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white">
            <Leaf size={25} className="text-emerald-700" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wide">SVAAS BIO INDUSTRIES</h1>
            <p className="mt-1 text-[10px] tracking-[2px] text-emerald-200">ADMIN PANEL</p>
          </div>
        </div>

        <div className="px-4 pt-8">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-emerald-200/70">Main Menu</p>
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.id;
              return (
                <button key={item.id} onClick={() => selectPage(item.id)} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${active ? 'bg-white text-emerald-800 shadow-sm' : 'text-emerald-50 hover:bg-white/10'}`}>
                  <Icon size={19} />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-emerald-50 hover:bg-white/10">
            <LogOut size={18} />
            Logout
          </button>
          <a href="/" className="mt-1 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-emerald-50 hover:bg-white/10">
            <ArrowRight size={18} />
            Back to Website
          </a>
          <p className="mt-5 text-center text-[10px] text-emerald-200/60">© SVAAS BIO INDUSTRIES LLP</p>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden" aria-label="Open menu">
              <Menu size={22} />
            </button>
            <div>
              <h2 className="font-bold text-slate-800">{pageTitle}</h2>
              <p className="hidden text-xs text-slate-400 sm:block">SVAAS / {pageTitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {['products', 'enquiries', 'orders'].includes(activePage) && (
              <div className="relative hidden sm:block">
                <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="w-48 rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-emerald-600" />
              </div>
            )}
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-800">A</div>
          </div>
        </header>

        <main className="p-5 sm:p-8">
          {activePage === 'dashboard' && renderDashboard()}
          {activePage === 'products' && renderProducts()}
          {activePage === 'enquiries' && renderEnquiries()}
          {activePage === 'orders' && renderOrders()}
          {activePage === 'settings' && renderSettings()}
        </main>
      </div>
    </div>
  );
}

export default AdminPage;

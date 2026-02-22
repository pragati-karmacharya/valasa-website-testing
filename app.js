// --- Mock Data ---
const inventoryData = [
    { id: 'PRD-001', name: 'DermaGlow Moisturizer 50ml', category: 'Skincare', stock: 120, status: 'In Stock', expiry: '2027-05-10', limit: 20 },
    { id: 'PRD-002', name: 'SunProtect SPF 50+', category: 'Skincare', stock: 15, status: 'Low Stock', expiry: '2026-06-15', limit: 30 },
    { id: 'PRD-003', name: 'VitaBoost C Serum', category: 'Supplement', stock: 85, status: 'In Stock', expiry: '2026-08-22', limit: 15 },
    { id: 'PRD-004', name: 'ClearSkin Acne Wash', category: 'Skincare', stock: 8, status: 'Low Stock', expiry: '2026-03-10', limit: 25 },
    { id: 'PRD-005', name: 'DermaHeal Ointment', category: 'Skincare', stock: 45, status: 'In Stock', expiry: '2026-04-05', limit: 10 },
    { id: 'PRD-006', name: 'Iron Plus Tablets', category: 'Supplement', stock: 200, status: 'In Stock', expiry: '2028-01-10', limit: 50 }
];

const salesData = [
    { id: 'ORD-1092', client: 'Patan Pharmacy', date: '2026-02-21', amount: '₨ 45,000', status: 'Delivered', items: [{ name: 'DermaGlow Moisturizer 50ml', qty: 10, price: '₨ 1,500' }, { name: 'SunProtect SPF 50+', qty: 15, price: '₨ 2,000' }] },
    { id: 'ORD-1091', client: 'Kathmandu Medico', date: '2026-02-20', amount: '₨ 12,500', status: 'Processing', items: [{ name: 'ClearSkin Acne Wash', qty: 25, price: '₨ 500' }] },
    { id: 'ORD-1090', client: 'Valley Care Store', date: '2026-02-20', amount: '₨ 89,000', status: 'Delivered', items: [{ name: 'VitaBoost C Serum', qty: 20, price: '₨ 3,500' }, { name: 'Iron Plus Tablets', qty: 19, price: '₨ 1,000' }] },
    { id: 'ORD-1089', client: 'Lalitpur Health', date: '2026-02-19', amount: '₨ 34,200', status: 'Shipped', items: [{ name: 'DermaHeal Ointment', qty: 38, price: '₨ 900' }] }
];

const clientData = [
    { id: 'CLI-001', name: 'Patan Pharmacy', location: 'Patan', contact: '9841000000', pan: '600123456' },
    { id: 'CLI-002', name: 'Kathmandu Medico', location: 'Kathmandu', contact: '9841000001', pan: '600123457' },
    { id: 'CLI-003', name: 'Valley Care Store', location: 'Bhaktapur', contact: '9841000002', pan: '600123458' },
    { id: 'CLI-004', name: 'Lalitpur Health', location: 'Lalitpur', contact: '9841000003', pan: '600123459' },
    { id: 'CLI-005', name: 'Bhaktapur Pharma', location: 'Bhaktapur', contact: '9841000004', pan: '600123460' }
];

const supplierData = [
    { id: 'SUP-001', name: 'Himalaya Wellness Importers', contact: 'sales@himalaya.np', type: 'Manufacturer' },
    { id: 'SUP-002', name: 'DermaCare Global Nepal', contact: 'import@dermacare.com.np', type: 'Importer' }
];

const paymentData = [
    { id: 'PAY-882', client: 'Patan Pharmacy', invoice: 'INV-022', dueDate: '2026-03-01', amount: '₨ 45,000', status: 'Pending', orderId: 'ORD-1092' },
    { id: 'PAY-881', client: 'Kathmandu Medico', invoice: 'INV-021', dueDate: '2026-02-18', amount: '₨ 22,000', status: 'Overdue', orderId: 'ORD-1088' },
    { id: 'PAY-880', client: 'Bhaktapur Pharma', invoice: 'INV-020', dueDate: '2026-02-25', amount: '₨ 67,500', status: 'Pending', orderId: 'ORD-1087' },
    { id: 'PAY-879', client: 'Valley Care Store', invoice: 'INV-019', dueDate: '2026-02-15', amount: '₨ 15,000', status: 'Paid', orderId: 'ORD-1086' }
];

// --- Utility Functions ---
function getRelativeDate(dateString) {
    const today = new Date('2026-02-21'); // Using current referenced date
    const target = new Date(dateString);
    const diffTime = target - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// --- Logic for AI and Alerts ---
function generateAlerts() {
    const alerts = [];

    // Check Inventory (Low Stock)
    inventoryData.forEach(item => {
        if (item.stock <= item.limit) {
            alerts.push({
                type: 'danger', icon: 'inventory_2',
                title: 'Low Stock Alert',
                desc: `${item.name} is running low (${item.stock} left). Reorder recommended.`
            });
        }

        // Check Expiry (within 60 days)
        const daysToExpiry = getRelativeDate(item.expiry);
        if (daysToExpiry > 0 && daysToExpiry <= 60) {
            alerts.push({
                type: 'warning', icon: 'timer',
                title: 'Near-Expiry Alert',
                desc: `${item.name} expires in ${daysToExpiry} days (${item.expiry}).`
            });
        }
    });

    // Check Payments (Overdue or due within 7 days)
    paymentData.forEach(pay => {
        if (pay.status !== 'Paid') {
            const daysToDue = getRelativeDate(pay.dueDate);
            if (daysToDue < 0) {
                alerts.push({
                    type: 'danger', icon: 'money_off',
                    title: 'Overdue Payment',
                    desc: `${pay.client} payment of ${pay.amount} was due on ${pay.dueDate}.`
                });
            } else if (daysToDue <= 7) {
                alerts.push({
                    type: 'warning', icon: 'schedule',
                    title: 'Payment Reminder',
                    desc: `${pay.client} payment of ${pay.amount} is due in ${daysToDue} days.`
                });
            }
        }
    });

    return alerts;
}

// --- Render Functions ---
function renderDashboard() {
    const alerts = generateAlerts();
    const lowStockCount = inventoryData.filter(i => i.stock <= i.limit).length;
    const overdueCount = paymentData.filter(p => p.status === 'Overdue').length;
    const totalSales = "₨ 1,245,500"; // Mock monthly figure

    const html = `
        <div class="dashboard-grid">
            <div class="stat-card">
                <div class="stat-header">
                    <span>Monthly Sales</span>
                    <div class="stat-icon"><span class="material-icons">trending_up</span></div>
                </div>
                <div class="stat-value">${totalSales}</div>
                <div class="stat-trend trend-up"><span class="material-icons">arrow_upward</span> +12% from last month</div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <span>Pending Payments</span>
                    <div class="stat-icon"><span class="material-icons">payments</span></div>
                </div>
                <div class="stat-value">${paymentData.filter(p => p.status !== 'Paid').length} Clients</div>
                <div class="stat-trend ${overdueCount > 0 ? 'trend-down' : 'trend-up'}">
                    <span class="material-icons">${overdueCount > 0 ? 'warning' : 'check_circle'}</span> 
                    ${overdueCount} Overdue
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <span>Inventory Alerts</span>
                    <div class="stat-icon"><span class="material-icons">warning</span></div>
                </div>
                <div class="stat-value">${lowStockCount} Items</div>
                <div class="stat-trend trend-down"><span class="material-icons">error_outline</span> Action Required</div>
            </div>
        </div>

        <div class="table-container">
            <div class="table-header">
                <h3>Priority Action Items</h3>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Type</th>
                        <th>Description</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${alerts.slice(0, 4).map(alert => `
                    <tr>
                        <td>
                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                                <span class="material-icons" style="color: var(--${alert.type})">${alert.icon}</span>
                                ${alert.title}
                            </div>
                        </td>
                        <td>${alert.desc}</td>
                        <td><span class="badge-status badge-${alert.type}">Urgent</span></td>
                    </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
    document.getElementById('view-dashboard').innerHTML = html;
}

function renderInventory() {
    const html = `
        <div class="table-container">
            <div class="table-header">
                <h3>Current Stock & Expiry Tracking</h3>
                <button class="ai-send" style="padding: 0.5rem 1rem; border-radius: 8px; border:none; background: var(--primary); color:white; cursor:pointer;">Export List</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Product ID</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Stock Level</th>
                        <th>Expiry Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${inventoryData.map(item => {
        const daysToExpiry = getRelativeDate(item.expiry);
        let expiryStatus = '';
        if (daysToExpiry <= 60) expiryStatus = '<span class="material-icons" style="font-size: 1rem; color: var(--warning); vertical-align: middle;">timer</span>';

        return `
                        <tr>
                            <td>${item.id}</td>
                            <td>${item.name}</td>
                            <td>${item.category}</td>
                            <td><strong>${item.stock}</strong> <span style="font-size:0.8rem; color:var(--text-muted)">/ Min ${item.limit}</span></td>
                            <td>${item.expiry} ${expiryStatus}</td>
                            <td><span class="badge-status badge-${item.status === 'In Stock' ? 'success' : 'danger'}">${item.status}</span></td>
                        </tr>
                    `}).join('')}
                </tbody>
            </table>
        </div>
    `;
    document.getElementById('view-inventory').innerHTML = html;
}

function renderSales() {
    const html = `
        <div class="table-container">
            <div class="table-header">
                <h3>Recent Orders (Retail Pharmacies)</h3>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Client</th>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${salesData.map(order => `
                        <tr>
                            <td><span class="link-text" style="cursor:pointer;" onclick="openOrderModal('${order.id}')">${order.id}</span></td>
                            <td>${order.name || order.client}</td>
                            <td>${order.date}</td>
                            <td>${order.amount}</td>
                            <td><span class="badge-status badge-${order.status === 'Delivered' ? 'success' : (order.status === 'Processing' ? 'warning' : 'info')}">${order.status}</span></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
    document.getElementById('view-sales').innerHTML = html;
}

function renderPayments() {
    const html = `
        <div class="table-container">
            <div class="table-header">
                <h3>Payment Tracking</h3>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Payment ID</th>
                        <th>Client / Invoice</th>
                        <th>Due Date</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Assoc. Order</th>
                    </tr>
                </thead>
                <tbody>
                    ${paymentData.map(pay => `
                        <tr>
                            <td>${pay.id}</td>
                            <td>${pay.client} <br><span style="font-size:0.8rem;color:var(--text-muted)">${pay.invoice}</span></td>
                            <td>${pay.dueDate}</td>
                            <td>${pay.amount}</td>
                            <td><span class="badge-status badge-${pay.status === 'Paid' ? 'success' : (pay.status === 'Overdue' ? 'danger' : 'warning')}">${pay.status}</span></td>
                            <td>
                                ${pay.orderId !== 'N/A' ? `<span class="link-text" style="cursor:pointer;" onclick="openOrderModal('${pay.orderId}')">${pay.orderId}</span>` : 'N/A'}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
    document.getElementById('view-payments').innerHTML = html;
}

function renderDirectories() {
    const html = `
        <div class="table-container" style="margin-bottom: 3rem;">
            <div class="table-header">
                <h3>Retail Clients Directory</h3>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Client ID</th>
                        <th>Pharmacy Name</th>
                        <th>PAN No.</th>
                        <th>Location</th>
                        <th>Contact</th>
                    </tr>
                </thead>
                <tbody>
                    ${clientData.map(c => `
                        <tr>
                            <td>${c.id}</td>
                            <td style="font-weight: 500; color: white;">${c.name}</td>
                            <td>${c.pan || 'N/A'}</td>
                            <td>${c.location}</td>
                            <td>${c.contact}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>

        <div class="table-container">
            <div class="table-header">
                <h3>Suppliers / Importers Directory</h3>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Supplier ID</th>
                        <th>Company Name</th>
                        <th>Type</th>
                        <th>Contact</th>
                    </tr>
                </thead>
                <tbody>
                    ${supplierData.map(s => `
                        <tr>
                            <td>${s.id}</td>
                            <td style="font-weight: 500; color: white;">${s.name}</td>
                            <td><span class="badge-status badge-info">${s.type || 'Supplier'}</span></td>
                            <td>${s.contact}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
    document.getElementById('view-directories').innerHTML = html;
}

function renderDataManagement() {
    const html = `
        <div class="form-panel">
            <div class="form-tabs">
                <button class="form-tab active" data-target="form-product">Add Product</button>
                <button class="form-tab" data-target="form-client">Add Client</button>
                <button class="form-tab" data-target="form-supplier">Add Supplier</button>
                <button class="form-tab" data-target="form-receivable">Account Receivable</button>
            </div>

            <!-- Product Form -->
            <form id="form-product" class="data-form">
                <h3>Add New Inventory Item</h3>
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top:1rem;">
                    <div class="form-group">
                        <label>Product Name</label>
                        <input type="text" class="form-control" id="prod-name" required>
                    </div>
                    <div class="form-group">
                        <label>Category</label>
                        <select class="form-control" id="prod-category" required>
                            <option value="Skincare">Skincare</option>
                            <option value="Supplement">Supplement</option>
                            <option value="Medical">Medical</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Initial Stock Count</label>
                        <input type="number" class="form-control" id="prod-stock" required min="1">
                    </div>
                    <div class="form-group">
                        <label>Low Stock Warning Limit</label>
                        <input type="number" class="form-control" id="prod-limit" required min="1">
                    </div>
                    <div class="form-group" style="grid-column: span 2;">
                        <label>Expiration Date</label>
                        <input type="date" class="form-control" id="prod-expiry" required>
                    </div>
                </div>
                <button type="submit" class="btn-submit"><span class="material-icons">add_box</span> Save Product</button>
            </form>

            <!-- Client Form -->
            <form id="form-client" class="data-form hidden" style="display:none;">
                <h3>Add New Retail Client</h3>
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top:1rem;">
                    <div class="form-group">
                        <label>Pharmacy / Client Name</label>
                        <input type="text" class="form-control" id="cli-name" required>
                    </div>
                    <div class="form-group">
                        <label>Location</label>
                        <input type="text" class="form-control" id="cli-location" required>
                    </div>
                    <div class="form-group" style="grid-column: span 2;">
                        <label>Contact Number</label>
                        <input type="text" class="form-control" id="cli-contact" required>
                    </div>
                </div>
                <button type="submit" class="btn-submit"><span class="material-icons">person_add</span> Save Client</button>
            </form>

            <!-- Supplier Form -->
            <form id="form-supplier" class="data-form hidden" style="display:none;">
                <h3>Add Importer / Supplier</h3>
                <div class="form-group" style="margin-top:1rem;">
                    <label>Supplier Company Name</label>
                    <input type="text" class="form-control" id="sup-name" required>
                </div>
                <div class="form-group">
                    <label>Contact Email / Number</label>
                    <input type="text" class="form-control" id="sup-contact" required>
                </div>
                <button type="submit" class="btn-submit"><span class="material-icons">local_shipping</span> Save Supplier</button>
            </form>

            <!-- Receivables Form -->
            <form id="form-receivable" class="data-form hidden" style="display:none;">
                <h3>Log New Account Receivable</h3>
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top:1rem;">
                    <div class="form-group">
                        <label>Client</label>
                        <select class="form-control" id="rec-client" required>
                            ${clientData.map(c => `<option value="${c.name}">${c.name}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Invoice Number</label>
                        <input type="text" class="form-control" id="rec-invoice" required>
                    </div>
                    <div class="form-group">
                        <label>Amount (₨)</label>
                        <input type="text" class="form-control" id="rec-amount" required>
                    </div>
                    <div class="form-group">
                        <label>Payment Due Date</label>
                        <input type="date" class="form-control" id="rec-due" required>
                    </div>
                </div>
                <button type="submit" class="btn-submit"><span class="material-icons">account_balance_wallet</span> Log Receivable</button>
            </form>
        </div>
    `;
    document.getElementById('view-data').innerHTML = html;

    // Attach Tab Logic
    const tabs = document.querySelectorAll('.form-tab');
    const forms = document.querySelectorAll('.data-form');
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            forms.forEach(f => f.style.display = 'none');
            document.getElementById(tab.dataset.target).style.display = 'block';
        });
    });

    // Attach Submit Handlers
    document.getElementById('form-product').addEventListener('submit', (e) => {
        e.preventDefault();
        inventoryData.push({
            id: 'PRD-' + Math.floor(Math.random() * 1000),
            name: document.getElementById('prod-name').value,
            category: document.getElementById('prod-category').value,
            stock: parseInt(document.getElementById('prod-stock').value),
            limit: parseInt(document.getElementById('prod-limit').value),
            status: 'In Stock',
            expiry: document.getElementById('prod-expiry').value
        });
        alert('Product successfully added to internal inventory.');
        e.target.reset();
        refreshAllViews();
    });

    document.getElementById('form-client').addEventListener('submit', (e) => {
        e.preventDefault();
        clientData.push({
            id: 'CLI-' + Math.floor(Math.random() * 1000),
            name: document.getElementById('cli-name').value,
            location: document.getElementById('cli-location').value,
            contact: document.getElementById('cli-contact').value
        });
        alert('Retail client added successfully.');
        e.target.reset();
        renderDataManagement(); // Re-render to update select dropdowns
    });

    document.getElementById('form-supplier').addEventListener('submit', (e) => {
        e.preventDefault();
        supplierData.push({
            id: 'SUP-' + Math.floor(Math.random() * 1000),
            name: document.getElementById('sup-name').value,
            contact: document.getElementById('sup-contact').value
        });
        alert('New supplier added successfully.');
        e.target.reset();
    });

    document.getElementById('form-receivable').addEventListener('submit', (e) => {
        e.preventDefault();
        paymentData.push({
            id: 'PAY-' + Math.floor(Math.random() * 1000),
            client: document.getElementById('rec-client').value,
            invoice: document.getElementById('rec-invoice').value,
            amount: '₨ ' + document.getElementById('rec-amount').value,
            dueDate: document.getElementById('rec-due').value,
            status: 'Pending',
            orderId: 'N/A'
        });
        alert('Receivable log added successfully.');
        e.target.reset();
        refreshAllViews();
    });
}

function refreshAllViews() {
    renderDashboard();
    renderInventory();
    renderSales();
    renderPayments();
    renderDirectories();
    renderDataManagement(); // Re-render to update select dropdowns in data forms
}

function openOrderModal(orderId) {
    const order = salesData.find(s => s.id === orderId);
    if (!order) {
        alert("Detailed manifest not available for past orders.");
        return;
    }

    const modalTitle = document.getElementById('modal-order-title');
    const modalBody = document.getElementById('modal-order-body');
    const modalOverlay = document.getElementById('modal-order');

    modalTitle.innerText = `Order Summary: ${order.id} - ${order.client}`;

    let itemsHtml = `
        <table style="width: 100%; margin-bottom: 0;">
            <thead>
                <tr>
                    <th style="padding-left: 0;">Item Name</th>
                    <th>Qty</th>
                    <th style="text-align: right; padding-right: 0;">Unit Price</th>
                </tr>
            </thead>
            <tbody>
    `;

    if (order.items && order.items.length > 0) {
        order.items.forEach(item => {
            itemsHtml += `
                <tr>
                    <td style="padding-left: 0; color: white;">${item.name}</td>
                    <td>${item.qty}</td>
                    <td style="text-align: right; padding-right: 0;">${item.price}</td>
                </tr>
            `;
        });
    } else {
        itemsHtml += `<tr><td colspan="3" style="padding-left: 0; color: var(--text-muted)">No detailed items logged.</td></tr>`;
    }

    itemsHtml += `
            </tbody>
        </table>
        <div class="modal-total">
            <span>Total Payable Amount</span>
            <span style="color: var(--primary)">${order.amount}</span>
        </div>
    `;

    modalBody.innerHTML = itemsHtml;
    modalOverlay.classList.add('show');
}

function updateNavigation(activeView) {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.view === activeView) {
            item.classList.add('active');
            document.getElementById('page-title').innerText = item.innerText.trim();
        }
    });

    document.querySelectorAll('.view-container').forEach(view => {
        view.classList.add('hidden');
    });
    document.getElementById(`view-${activeView}`).classList.remove('hidden');
}

// --- UI Interaction & Init ---
document.addEventListener('DOMContentLoaded', () => {
    // Initial Renders
    renderDashboard();
    renderDataManagement();
    renderDirectories();
    renderInventory();
    renderSales();
    renderPayments();

    // Notifications init
    const alerts = generateAlerts();
    document.getElementById('notification-count').innerText = alerts.length;

    const notifList = document.getElementById('notification-list');
    notifList.innerHTML = alerts.map(a => `
        <div class="notification-item ${a.type}">
            <span class="material-icons icon">${a.icon}</span>
            <div class="notification-content">
                <h4>${a.title}</h4>
                <p>${a.desc}</p>
            </div>
        </div>
    `).join('');

    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('.material-icons');

    // Check saved preference
    const savedTheme = localStorage.getItem('vt-theme') || 'dark';
    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        themeIcon.innerText = 'dark_mode';
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        if (currentTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            themeIcon.innerText = 'dark_mode';
            localStorage.setItem('vt-theme', 'light');
        } else {
            document.documentElement.removeAttribute('data-theme');
            themeIcon.innerText = 'light_mode';
            localStorage.setItem('vt-theme', 'dark');
        }
    });

    // Event Listeners
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            updateNavigation(item.dataset.view);
        });
    });

    // Alert Panel Toggle
    const notifIcon = document.getElementById('header-alerts');
    const notifPanel = document.getElementById('notification-panel');
    notifIcon.addEventListener('click', () => {
        notifPanel.classList.toggle('show');
    });

    // Close panel when clicking outside
    document.addEventListener('click', (e) => {
        if (!notifPanel.contains(e.target) && !notifIcon.contains(e.target)) {
            notifPanel.classList.remove('show');
        }
    });

    // Close Modal Logic
    const modalOverlay = document.getElementById('modal-order');
    document.getElementById('close-modal-order').addEventListener('click', () => {
        modalOverlay.classList.remove('show');
    });

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('show');
        }
    });

    // AI Assistant Toggle
    const aiToggle = document.getElementById('ai-toggle');
    const aiAssistant = document.getElementById('ai-assistant');
    aiToggle.addEventListener('click', () => {
        aiAssistant.classList.toggle('open');
    });

    // AI Interaction Logic
    const aiInput = document.getElementById('ai-input');
    const aiSend = document.getElementById('ai-send');
    const chatContainer = document.getElementById('chat-messages');

    function handleAIQuery() {
        const query = aiInput.value.trim().toLowerCase();
        if (!query) return;

        // Add User Message
        chatContainer.innerHTML += `<div class="chat-message user">${query}</div>`;
        aiInput.value = '';
        chatContainer.scrollTop = chatContainer.scrollHeight;

        // Process Query
        setTimeout(() => {
            let responseItems = [];
            let prefix = "Here is what I found:";

            // Advanced querying logic
            if (query.includes('expire') || query.includes('expiry')) {
                const nearExpiry = inventoryData.filter(i => getRelativeDate(i.expiry) <= 60);
                prefix = nearExpiry.length > 0 ? "These products are nearing expiration:" : "No products are expiring soon.";
                responseItems = nearExpiry.map(i => `- ${i.name} (Exp: ${i.expiry})`);
            }
            else if (query.includes('low') || query.includes('stock')) {
                const lowStock = inventoryData.filter(i => i.stock <= i.limit);
                prefix = lowStock.length > 0 ? "These items are low in stock:" : "Inventory levels are good.";
                responseItems = lowStock.map(i => `- ${i.name}: ${i.stock} left`);
            }
            else if (query.includes('due') || query.includes('payment') || query.includes('next week') || query.includes('overdue')) {
                const duePayments = paymentData.filter(p => p.status !== 'Paid');
                prefix = duePayments.length > 0 ? "The following clients have pending/overdue payments:" : "No upcoming due payments.";
                responseItems = duePayments.map(p => `- ${p.client}: ${p.amount} (Due: ${p.dueDate}) [${p.status}]`);
            }
            else if (query.includes('client')) {
                prefix = `We currently have ${clientData.length} retail clients logged:`;
                responseItems = clientData.map(c => `- ${c.name} (${c.location}) | Ph: ${c.contact}`);
            }
            else if (query.includes('supplier') || query.includes('importer')) {
                prefix = `We currently source from ${supplierData.length} suppliers:`;
                responseItems = supplierData.map(s => `- ${s.name} [${s.type}]`);
            }
            else if (query.includes('product') || query.includes('inventory')) {
                prefix = `Quick summary of inventory (${inventoryData.length} products total):`;
                responseItems = inventoryData.slice(0, 5).map(i => `- ${i.name}: ${i.stock} units`);
                if (inventoryData.length > 5) responseItems.push('...and more. See [Inventory] table.');
            }
            else if (query.includes('order') || query.includes('sale')) {
                const recent = salesData.slice(0, 3);
                prefix = `Here are the ${recent.length} most recent orders:`;
                responseItems = recent.map(o => `- ${o.id} | ${o.client} | ${o.amount}`);
            }
            else {
                prefix = "I can help you monitor expiries, low stock, due payments, or provide summaries of connected Clients, Suppliers, Products, and Orders. How can I help?";
            }

            const botMsg = `
                <div class="chat-message bot">
                    ${prefix}<br>
                    ${responseItems.join('<br>')}
                </div>
            `;
            chatContainer.innerHTML += botMsg;
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }, 600);
    }

    aiSend.addEventListener('click', handleAIQuery);
    aiInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleAIQuery();
    });
});

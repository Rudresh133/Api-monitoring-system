
// ==================================
// THEME MANAGEMENT
// ==================================

function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");

    const button = document.getElementById("themeToggle");

    if (button) {
        button.innerHTML = theme === "dark"
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
    }

    localStorage.setItem("apiDashboardTheme", theme);

    drawCharts();
}

function toggleTheme() {
    const isDark = document.body.classList.contains("dark");

    applyTheme(isDark ? "light" : "dark");
}

// Load previously selected theme
const savedTheme = localStorage.getItem("apiDashboardTheme") || "light";
applyTheme(savedTheme);


// ==================================
// SAMPLE API DATA
// ==================================

const endpoints = [
    {
        name: "User Authentication",
        url: "/api/auth",
        method: "POST",
        status: "Online",
        time: 112,
        uptime: "99.99%"
    },
    {
        name: "User Management",
        url: "/api/users",
        method: "GET",
        status: "Online",
        time: 95,
        uptime: "99.98%"
    },
    {
        name: "Payment Gateway",
        url: "/api/payments",
        method: "POST",
        status: "Degraded",
        time: 320,
        uptime: "98.90%"
    },
    {
        name: "Product Service",
        url: "/api/products",
        method: "GET",
        status: "Online",
        time: 87,
        uptime: "99.99%"
    },
    {
        name: "Notification API",
        url: "/api/notifications",
        method: "GET",
        status: "Offline",
        time: 0,
        uptime: "95.20%"
    }
];

const activities = [
    "User API health check successful",
    "Payment API response time increased",
    "Product API returned HTTP 200",
    "Monitoring service started",
    "Notification API connection failed"
];

const requests = [
    { url: "/api/users", method: "GET", status: 200, time: 95, when: "Just now" },
    { url: "/api/auth", method: "POST", status: 200, time: 112, when: "1 min ago" },
    { url: "/api/payments", method: "POST", status: 500, time: 320, when: "2 min ago" },
    { url: "/api/products", method: "GET", status: 200, time: 87, when: "3 min ago" },
    { url: "/api/notifications", method: "GET", status: 503, time: 0, when: "5 min ago" }
];


// ==================================
// RENDER ENDPOINTS
// ==================================

function renderEndpoints() {
    document.getElementById("endpointList").innerHTML =
        endpoints.slice(0, 4).map(api => `
            <div class="endpoint">
                <div class="endpoint-info">
                    <div class="endpoint-icon">⌘</div>
                    <div>
                        <div class="endpoint-name">${api.name}</div>
                        <div class="endpoint-url">${api.url}</div>
                    </div>
                </div>
                <span class="status ${api.status.toLowerCase()}">
                    ${api.status}
                </span>
            </div>
        `).join("");

    document.getElementById("allEndpoints").innerHTML =
        endpoints.map(api => `
            <tr>
                <td>${api.name}</td>
                <td>${api.method}</td>
                <td>
                    <span class="status ${api.status.toLowerCase()}">
                        ${api.status}
                    </span>
                </td>
                <td>${api.time} ms</td>
                <td>${api.uptime}</td>
            </tr>
        `).join("");
}


// ==================================
// RENDER ACTIVITY
// ==================================

function renderActivity() {
    const html = activities.map((item, index) => `
        <div class="activity">
            <div class="activity-dot"
                style="background:${index === 1 || index === 4 ? '#f3ad48' : '#27bd83'}">
            </div>
            <div>
                <div class="activity-text">${item}</div>
                <div class="activity-time">${index + 1} minutes ago</div>
            </div>
        </div>
    `).join("");

    document.getElementById("activityList").innerHTML = html;
    document.getElementById("fullActivity").innerHTML = html;
}


// ==================================
// RENDER REQUESTS
// ==================================

function renderRequests() {
    document.getElementById("requestTable").innerHTML =
        requests.map(req => `
            <tr>
                <td>${req.url}</td>
                <td><span class="method">${req.method}</span></td>
                <td>
                    <span class="status ${req.status === 200 ? 'online' : 'offline'}">
                        ${req.status}
                    </span>
                </td>
                <td>${req.time} ms</td>
                <td>${req.when}</td>
            </tr>
        `).join("");
}


// ==================================
// NAVIGATION
// ==================================

function showPage(page) {
    document.querySelectorAll(".section").forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(page).classList.add("active");

    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.toggle("active", item.dataset.page === page);
    });

    document.getElementById("sidebar").classList.remove("open");

    if (page === "performance") {
        setTimeout(drawCharts, 50);
    }
}

document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", () => {
        showPage(item.dataset.page);
    });
});


// ==================================
// MOBILE SIDEBAR
// ==================================

function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("open");
}


// ==================================
// ADD NEW API
// ==================================

function addEndpoint() {
    const name = prompt("Enter API name:");
    if (!name) return;

    const url = prompt("Enter API endpoint URL:");
    if (!url) return;

    endpoints.push({
        name: name,
        url: url,
        method: "GET",
        status: "Online",
        time: 100,
        uptime: "100%"
    });

    renderEndpoints();

    alert("API endpoint added successfully!");
}


// ==================================
// REFRESH DASHBOARD
// ==================================

function refreshData() {
    endpoints.forEach(api => {
        if (api.status !== "Offline") {
            api.time = Math.floor(80 + Math.random() * 150);
        }
    });

    document.getElementById("response").innerText =
        Math.floor(100 + Math.random() * 50) + "ms";

    renderEndpoints();
    renderRequests();
    drawCharts();
}


// ==================================
// SEARCH
// ==================================

document.getElementById("search").addEventListener("input", function() {
    const query = this.value.toLowerCase();

    document.querySelectorAll("#endpointList .endpoint").forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(query)
            ? "flex"
            : "none";
    });
});


// ==================================
// SETTINGS
// ==================================

function saveSettings() {
    const interval = document.getElementById("interval").value;
    const notifications = document.getElementById("notifications").checked;

    alert(
        "Settings saved!\n" +
        "Monitoring interval: " + interval + " seconds\n" +
        "Notifications: " + (notifications ? "Enabled" : "Disabled")
    );
}


// ==================================
// CHART GENERATOR
// ==================================

function drawChart(canvasId) {
    const canvas = document.getElementById(canvasId);

    if (!canvas || !canvas.getBoundingClientRect().width) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = rect.width;
    const h = rect.height;

    const dark = document.body.classList.contains("dark");

    const gridColor = dark ? "#34394d" : "#ededf3";
    const textColor = dark ? "#a0a5b8" : "#999cab";

    const left = 35;
    const right = 10;
    const top = 15;
    const bottom = 25;

    const values = Array.from({ length: 24 }, () =>
        Math.floor(80 + Math.random() * 120)
    );

    const max = 250;
    const plotHeight = h - top - bottom;

    // GRID LINES
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;

    for (let i = 0; i < 5; i++) {
        const y = top + (plotHeight / 4) * i;

        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(w - right, y);
        ctx.stroke();

        ctx.fillStyle = textColor;
        ctx.font = "10px Arial";
        ctx.fillText(Math.round(max - i * max / 4), 2, y + 3);
    }

    // POINTS
    const points = values.map((v, i) => ({
        x: left + (i / (values.length - 1)) * (w - left - right),
        y: top + plotHeight - (v / max) * plotHeight
    }));

    // LINE
    ctx.beginPath();

    points.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
    });

    ctx.strokeStyle = "#8064f5";
    ctx.lineWidth = 3;
    ctx.stroke();

    // GRADIENT
    ctx.lineTo(points[points.length - 1].x, h - bottom);
    ctx.lineTo(points[0].x, h - bottom);
    ctx.closePath();

    const gradient = ctx.createLinearGradient(0, top, 0, h);
    gradient.addColorStop(0, "rgba(128,100,245,.25)");
    gradient.addColorStop(1, "rgba(128,100,245,0)");

    ctx.fillStyle = gradient;
    ctx.fill();

    // POINT CIRCLES
    points.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#8064f5";
        ctx.fill();
    });

    // X LABELS
    ctx.fillStyle = textColor;
    ctx.font = "10px Arial";

    ["12 AM", "4 AM", "8 AM", "12 PM", "4 PM", "8 PM", "Now"]
        .forEach((label, i) => {
            const x = left + (i / 6) * (w - left - right);
            ctx.fillText(label, x - 12, h - 5);
        });
}

function drawCharts() {
    drawChart("responseChart");
    drawChart("performanceChart");
}


// ==================================
// INITIALIZE DASHBOARD
// ==================================

renderEndpoints();
renderActivity();
renderRequests();

setTimeout(drawCharts, 100);

window.addEventListener("resize", drawCharts);

// Demo refresh every 30 seconds
setInterval(refreshData, 30000);

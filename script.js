
const endpoints = [
    {name:"Authentication API",url:"/api/auth",method:"POST",status:"Online",time:112},
    {name:"User Management",url:"/api/users",method:"GET",status:"Online",time:95},
    {name:"Payment Gateway",url:"/api/payments",method:"POST",status:"Degraded",time:320},
    {name:"Product Service",url:"/api/products",method:"GET",status:"Online",time:87},
    {name:"Notification API",url:"/api/notifications",method:"GET",status:"Offline",time:0}
];

const activities = [
    "User API health check successful",
    "Payment API response time increased",
    "Product API returned HTTP 200",
    "Monitoring service started",
    "Notification API connection failed"
];

const requests = [
    {url:"/api/users",method:"GET",status:200,time:95,when:"Just now"},
    {url:"/api/auth",method:"POST",status:200,time:112,when:"1 min ago"},
    {url:"/api/payments",method:"POST",status:500,time:320,when:"2 min ago"},
    {url:"/api/products",method:"GET",status:200,time:87,when:"3 min ago"},
    {url:"/api/notifications",method:"GET",status:503,time:0,when:"5 min ago"}
];

function statusClass(status) {
    return status.toLowerCase();
}

function renderEndpoints() {
    document.getElementById("endpointList").innerHTML =
        endpoints.slice(0,4).map(api => `
            <div class="endpoint">
                <div>
                    <b>${api.name}</b>
                    <p>${api.url}</p>
                </div>
                <span class="status ${statusClass(api.status)}">
                    ${api.status}
                </span>
            </div>
        `).join("");

    document.getElementById("allEndpoints").innerHTML =
        endpoints.map(api => `
            <tr>
                <td>${api.name}</td>
                <td>${api.url}</td>
                <td>${api.method}</td>
                <td><span class="status ${statusClass(api.status)}">${api.status}</span></td>
                <td>${api.time} ms</td>
            </tr>
        `).join("");
}

function renderActivities() {
    const html = activities.map((activity,index) => `
        <div class="activity">
            ${activity}
            <small>${index+1} minutes ago</small>
        </div>
    `).join("");

    document.getElementById("activityList").innerHTML = html;
    document.getElementById("fullLogs").innerHTML = html;
}

function renderRequests() {
    document.getElementById("requestTable").innerHTML =
        requests.map(req => `
            <tr>
                <td>${req.url}</td>
                <td><span class="method">${req.method}</span></td>
                <td>
                    <span class="status ${req.status===200?'online':'offline'}">
                        ${req.status}
                    </span>
                </td>
                <td>${req.time} ms</td>
                <td>${req.when}</td>
            </tr>
        `).join("");
}

function addAPI() {
    const name = prompt("Enter API name:");
    if(!name) return;

    const url = prompt("Enter API URL:");
    if(!url) return;

    endpoints.push({
        name,
        url,
        method:"GET",
        status:"Online",
        time:100
    });

    renderEndpoints();
    alert("API added successfully!");
}

function refreshDashboard() {
    endpoints.forEach(api => {
        if(api.status !== "Offline") {
            api.time = Math.floor(Math.random()*150)+80;
        }
    });

    document.getElementById("response").innerText =
        Math.floor(Math.random()*50+100)+"ms";

    renderEndpoints();
    renderRequests();
    drawCharts();
}

function drawChart(id) {
    const canvas = document.getElementById(id);
    if(!canvas || !canvas.getBoundingClientRect().width) return;

    const ctx = canvas.getContext("2d");
    const width = canvas.clientWidth;
    const height = 260;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width*dpr;
    canvas.height = height*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);

    const values = Array.from({length:24},() =>
        Math.random()*150+60
    );

    const max = 250;
    const left = 35;
    const right = 10;
    const top = 20;
    const bottom = 30;
    const plotHeight = height-top-bottom;

    ctx.strokeStyle = "#ededf3";
    ctx.fillStyle = "#999";
    ctx.font = "11px Arial";

    for(let i=0;i<5;i++) {
        const y = top+i*plotHeight/4;

        ctx.beginPath();
        ctx.moveTo(left,y);
        ctx.lineTo(width-right,y);
        ctx.stroke();

        ctx.fillText(Math.round(max-i*max/4),2,y+4);
    }

    const points = values.map((value,index) => ({
        x:left+index*(width-left-right)/(values.length-1),
        y:top+plotHeight-(value/max)*plotHeight
    }));

    ctx.beginPath();

    points.forEach((point,index) => {
        if(index===0) ctx.moveTo(point.x,point.y);
        else ctx.lineTo(point.x,point.y);
    });

    ctx.strokeStyle = "#8064f5";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.lineTo(points[points.length-1].x,height-bottom);
    ctx.lineTo(points[0].x,height-bottom);
    ctx.closePath();

    const gradient = ctx.createLinearGradient(0,top,0,height);
    gradient.addColorStop(0,"rgba(128,100,245,0.25)");
    gradient.addColorStop(1,"rgba(128,100,245,0)");

    ctx.fillStyle = gradient;
    ctx.fill();

    points.forEach(point => {
        ctx.beginPath();
        ctx.arc(point.x,point.y,3,0,Math.PI*2);
        ctx.fillStyle = "#8064f5";
        ctx.fill();
    });
}

function drawCharts() {
    drawChart("chart");
    drawChart("performanceChart");
}

// SEARCH ENDPOINTS
document.getElementById("search").addEventListener("input",function() {
    const query = this.value.toLowerCase();

    document.querySelectorAll("#endpointList .endpoint").forEach(item => {
        item.style.display =
            item.innerText.toLowerCase().includes(query) ? "flex" : "none";
    });
});

// INITIALIZE
renderEndpoints();
renderActivities();
renderRequests();

drawCharts();

window.addEventListener("resize",drawCharts);

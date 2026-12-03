
// Get HTML elements
const registerBox = document.getElementById("registerBox");
const loginBox = document.getElementById("loginBox");
const dashboard = document.getElementById("dashboard");

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

const registerMessage = document.getElementById("registerMessage");
const loginMessage = document.getElementById("loginMessage");

const showLogin = document.getElementById("showLogin");
const showRegister = document.getElementById("showRegister");

const logoutBtn = document.getElementById("logoutBtn");

// Switch between forms
showLogin.addEventListener("click", (event) => {
    event.preventDefault();
    registerBox.classList.add("hidden");
    loginBox.classList.remove("hidden");
    registerMessage.textContent = "";
    loginMessage.textContent = "";
});

showRegister.addEventListener("click", (event) => {
    event.preventDefault();
    loginBox.classList.add("hidden");
    registerBox.classList.remove("hidden");
    loginMessage.textContent = "";
    registerMessage.textContent = "";
});

// Get registered users
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

// Save users
function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// SHA-256 password hashing
async function hashPassword(password) {
    const data = new TextEncoder().encode(password);
    const hash = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hash))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// Password validation
function isValidPassword(password) {
    return password.length >= 8 && /\d/.test(password);
}

// Registration
registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    registerMessage.style.color = "#d93025";

    if (!name || !email || !password || !confirmPassword) {
        registerMessage.textContent = "Please fill in all fields.";
        return;
    }

    if (!isValidPassword(password)) {
        registerMessage.textContent =
            "Password must have at least 8 characters and one number.";
        return;
    }

    if (password !== confirmPassword) {
        registerMessage.textContent = "Passwords do not match.";
        return;
    }

    const users = getUsers();

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        registerMessage.textContent = "This email is already registered.";
        return;
    }

    try {
        const passwordHash = await hashPassword(password);

        users.push({
            name: name,
            email: email,
            passwordHash: passwordHash
        });

        saveUsers(users);

        registerMessage.style.color = "green";
        registerMessage.textContent =
            "Registration successful! Please login.";

        registerForm.reset();
    } catch (error) {
        registerMessage.textContent =
            "Security feature unavailable. Please use Live Server.";
    }
});

// Login
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    loginMessage.style.color = "#d93025";

    try {
        const passwordHash = await hashPassword(password);
        const users = getUsers();

        const user = users.find(item =>
            item.email === email &&
            item.passwordHash === passwordHash
        );

        if (!user) {
            loginMessage.textContent = "Invalid email or password.";
            return;
        }

        // Create login session
        sessionStorage.setItem("loggedInEmail", user.email);

        loginForm.reset();
        loginMessage.textContent = "";

        showDashboard(user);
    } catch (error) {
        loginMessage.textContent =
            "Login unavailable. Please use Live Server.";
    }
});

// Show dashboard
function showDashboard(user) {
    registerBox.classList.add("hidden");
    loginBox.classList.add("hidden");
    dashboard.classList.remove("hidden");

    document.getElementById("welcomeMessage").textContent =
        "Welcome, " + user.name + "!";
}

// Logout
logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem("loggedInEmail");

    dashboard.classList.add("hidden");
    loginBox.classList.remove("hidden");

    loginMessage.textContent = "";
});

// Restore active session after page refresh
function checkSession() {
    const email = sessionStorage.getItem("loggedInEmail");

    if (!email) return;

    const users = getUsers();
    const user = users.find(item => item.email === email);

    if (user) {
        showDashboard(user);
    } else {
        sessionStorage.removeItem("loggedInEmail");
    }
}

checkSession();

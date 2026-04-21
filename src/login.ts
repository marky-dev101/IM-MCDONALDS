import logo from "./assets/images.png";

export function renderLogin(container: HTMLDivElement) {
  container.innerHTML = `
    <div class="bg-gray-100 min-h-screen flex items-center justify-center p-4">
      <div class="bg-white w-full max-w-md rounded-2xl shadow-lg p-6 relative">

        <!-- Close -->
        <button class="absolute top-4 right-4 text-gray-500 text-xl hover:text-black transition">✕</button>

        <!-- Logo -->
        <div class="flex justify-center mb-4">
          <img src="${logo}" class="w-14 h-14 object-contain hover:scale-105 transition duration-200" />
        </div>

        <!-- Title -->
        <h2 class="text-center text-xl font-bold">Welcome back!</h2>
        <p class="text-center text-gray-600 mb-6">Sign in to your account.</p>

        <!-- Email -->
        <input id="email"
          type="email"
          placeholder="Email"
          class="w-full mb-4 px-4 py-3 rounded-lg bg-gray-100 outline-none focus:ring-2 focus:ring-red-400 transition"
        />

        <!-- Password -->
        <div class="relative mb-2">
          <input id="password"
            type="password"
            placeholder="Password"
            class="w-full px-4 py-3 rounded-lg bg-gray-100 outline-none focus:ring-2 focus:ring-red-400 transition"
          />
          <span id="togglePassword"
            class="absolute right-3 top-3 cursor-pointer select-none">👁️</span>
        </div>

        <!-- Forgot -->
        <div class="text-center mb-4">
          <a class="text-red-600 text-sm font-semibold hover:underline cursor-pointer">
            Forgot your password?
          </a>
        </div>

        <!-- Login -->
        <button id="loginBtn"
          class="w-full bg-gray-300 text-gray-500 py-3 rounded-full font-semibold mb-4 transition duration-200"
          disabled
        >
          Log In
        </button>

        <!-- Message -->
        <p id="message" class="text-center text-sm"></p>

        <!-- Divider -->
        <div class="flex items-center my-4">
          <div class="flex-grow h-px bg-gray-300"></div>
          <span class="px-3 text-gray-500 text-sm">OR</span>
          <div class="flex-grow h-px bg-gray-300"></div>
        </div>

        <!-- Facebook -->
        <button class="w-full border py-3 rounded-full mb-3 transition duration-200 hover:bg-blue-50 hover:border-blue-400">
          Log in with Facebook
        </button>

        <!-- Guest -->
        <button class="w-full border py-3 rounded-full font-semibold transition duration-200 hover:bg-gray-100">
          Continue as guest
        </button>

      </div>
    </div>
  `;

  // ===== Logic =====
  const email = document.getElementById("email") as HTMLInputElement;
  const password = document.getElementById("password") as HTMLInputElement;
  const loginBtn = document.getElementById("loginBtn") as HTMLButtonElement;
  const message = document.getElementById("message") as HTMLParagraphElement;
  const toggle = document.getElementById("togglePassword") as HTMLSpanElement;

  function validate() {
    const isValid = email.value.length > 3 && password.value.length > 3;

    loginBtn.disabled = !isValid;

    loginBtn.classList.toggle("bg-red-600", isValid);
    loginBtn.classList.toggle("text-white", isValid);
    loginBtn.classList.toggle("hover:bg-red-700", isValid);
    loginBtn.classList.toggle("cursor-pointer", isValid);

    loginBtn.classList.toggle("bg-gray-300", !isValid);
    loginBtn.classList.toggle("text-gray-500", !isValid);
    loginBtn.classList.toggle("cursor-not-allowed", !isValid);
  }

  email.addEventListener("input", validate);
  password.addEventListener("input", validate);

  toggle.addEventListener("click", () => {
    password.type = password.type === "password" ? "text" : "password";
  });

  loginBtn.addEventListener("click", () => {
    if (email.value === "test@test.com" && password.value === "1234") {
      message.textContent = "Login successful ✅";
      message.className = "text-green-600 text-center mt-2";
    } else {
      message.textContent = "Invalid credentials ❌";
      message.className = "text-red-600 text-center mt-2";
    }
  });
}
const loginEmailInput = document.getElementById("loginEmailInput");
const loginPasswordInput = document.getElementById("loginPasswordInput");
const loginBtn = document.getElementById("loginBtn");
const loginForm = document.getElementById("loginForm");
const checkbox = document.getElementById("checkbox");
const checkLabel = document.getElementById("checkLabel");
const body = document.getElementById("body");
const darkmodeToggle = document.getElementById("darkmodeToggle");
const h1 = document.getElementById("h1");
const texts = document.querySelectorAll("p, a, span"); 
const inputs = document.querySelectorAll("input");
const buttons = document.querySelectorAll("button");
darkmodeToggle.addEventListener("click", () => {
  if (body.style.backgroundColor === "black") {
    body.style.backgroundColor = "white";
  } else {
    body.style.backgroundColor = "black";
  }
  const isDarkmodeActive = body.style.backgroundColor === "black";
  h1.style.color = isDarkmodeActive ? "white" : "black";
  texts.forEach(el => el.style.color = isDarkmodeActive ? "white" : "#374151");
  inputs.forEach(input => {
    input.style.color = isDarkmodeActive ? "white" : "black";
    input.style.backgroundColor = "transparent";
    input.style.setProperty('--placeholder-color', isDarkmodeActive ? 'white' : '#6B7280');
    input.style.setProperty('color-scheme', isDarkmodeActive ? 'dark' : 'light');
  });
  buttons.forEach(btn => {
    btn.style.backgroundColor = isDarkmodeActive ? "#374151" : "white";
    btn.style.color = isDarkmodeActive ? "white" : "black";
  });
  if (checkLabel) {
    checkLabel.style.color = isDarkmodeActive ? "white" : "black";
  }

  darkmodeToggle.innerText = isDarkmodeActive ? "Disable Darkmode" : "Enable Darkmode";
});
const loginUser = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("https://ilkinibadov.com/api/v1/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: loginEmailInput.value,
        password: loginPasswordInput.value,
      }),
      headers: {
        "Content-Type": "application/json"
      }
    });

    const data = await res.json();

    if(res.ok){
      const token = data.token;

      if(checkbox?.checked){
        const days = 15;
        document.cookie = `token=${token}; path=/; max-age=${60*60*24*days}`;
      } else {
        localStorage.setItem("token", token);
      }
      window.location.href = "http://127.0.0.1:5500/index.html";
    } else {
      alert(data.error);
    }

  } catch (error) {
    console.error(error);
    alert("Error");
  }
};

loginForm?.addEventListener("submit", loginUser);

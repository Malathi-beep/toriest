function login(){
  const phone = document.getElementById("phone").value.trim();
  const pass = document.getElementById("password").value.trim();
  const error = document.getElementById("error");
  if(phone.length < 10){ error.textContent="Enter valid phone number"; return; }
  if(!pass){ error.textContent="Enter password"; return; }
  window.location.href = "home.html";
}

function filterPlaces(){
  const q = document.getElementById("searchInput").value.toLowerCase();
  document.querySelectorAll(".card").forEach(c=>{
    c.style.display = c.dataset.name.includes(q) ? "block" : "none";
  });
}

function bookNow(){
  const n = bname.value.trim(), p = bphone.value.trim(), pl = bplace.value.trim();
  bookMsg.textContent = (n && p && pl) ? "Order sent successfully!" : "Fill all booking details!";
  bookMsg.className = (n && p && pl) ? "ok" : "err";
}

function sendContact(){
  const n = cname.value.trim(), p = cphone.value.trim(), m = cmsg.value.trim();
  contactMsg.textContent = (n && p && m) ? "Message sent!" : "Fill all contact details!";
  contactMsg.className = (n && p && m) ? "ok" : "err";
}

function showMap(place){
  document.getElementById("mapFrame").src =
    "https://www.google.com/maps?q=" + place + "&z=12&output=embed";
}

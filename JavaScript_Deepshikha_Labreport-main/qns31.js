function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++)
    if (n % i === 0) return false;
  return true;
}

function generate() {
  const limit = document.getElementById("num").value;
  const out = document.getElementById("output");
  out.innerHTML = "";

  for (let i = 1; i <= limit; i++) {
    const div = document.createElement("div");
    div.textContent = i;
    div.style.display = "inline-block";
    div.style.padding = "10px";
    div.style.margin = "5px";

    if (isPrime(i)) div.style.background = "red";
    else if (i % 2 === 0) div.style.background = "green";
    else div.style.background = "yellow";

    out.appendChild(div);
  }
}
async function checkBackend() {
  try {
    const res = await fetch("http://localhost:5000/health");
    const data = await res.json();

    document.getElementById("response").innerText = 
      JSON.stringify(data, null, 2);
  } catch (err) {
    document.getElementById("response").innerText = 
      "Backend not reachable!";
  }
}

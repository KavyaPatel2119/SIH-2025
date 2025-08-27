document.getElementById("sihForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Stop normal form action

  const data = {
    name: document.getElementById("name").value.trim(),
    personalEmail: document.getElementById("personalEmail").value.trim(),
    kuId: document.getElementById("kuId").value.trim(),
    enrollmentId: document.getElementById("enrollmentId").value.trim(),
    uniEmail: document.getElementById("uniEmail").value.trim(),
    className: document.getElementById("class").value.trim(),
    branch: document.getElementById("branch").value.trim(),
    yearSem: document.getElementById("yearSem").value.trim(),
    contact: document.getElementById("contact").value.trim()
  };

  // ✅ Validation
  if (!data.name || !data.personalEmail || !data.kuId || !data.enrollmentId ||
      !data.uniEmail || !data.className || !data.branch || !data.yearSem || !data.contact) {
    alert("⚠️ Please fill all fields!");
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(data.personalEmail) || !emailPattern.test(data.uniEmail)) {
    alert("⚠️ Please enter valid email addresses!");
    return;
  }

  if (!/^[0-9]{10}$/.test(data.contact)) {
    alert("⚠️ Contact number must be 10 digits!");
    return;
  }

  // ✅ Send to Flask backend
  fetch("/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  .then(res => res.text())
  .then(msg => {
    alert(msg);
    document.getElementById("sihForm").reset(); // clear form after success
  })
  .catch(err => alert("❌ Error: " + err));
});

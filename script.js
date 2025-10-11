document.addEventListener("DOMContentLoaded", function () {

  const form = document.querySelector("form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  form.addEventListener("submit", function (event) {
    let isValid = true;
    let errorMsg = "";


    if (nameInput.value.trim() === "") {
      isValid = false;
      errorMsg += "Tên không được để trống.\n";
    }


    const rawEmail = emailInput.value;
    const trimmed = rawEmail.trim();
    const cleaned = trimmed.replace(/[\u00A0\u200B\uFEFF]/g, "");
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    console.log("rawEmail:", JSON.stringify(rawEmail));
    console.log("cleaned:", JSON.stringify(cleaned));
    console.log("charCodes:", [...cleaned].map(c => c.charCodeAt(0)));
    if (!emailRegex.test(emailInput.value.trim())) {
      isValid = false;
      errorMsg += "Email không đúng định dạng.\n";
    }


    if (messageInput.value.trim().length < 10) {
      isValid = false;
      errorMsg += "Nội dung phải có ít nhất 10 ký tự.\n";
    }


    if (!isValid) {
      event.preventDefault();
      alert(errorMsg);
    }
  });


  const checkboxes = document.querySelectorAll("table input[type='checkbox']");

  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", function () {
      const row = this.closest("tr");
      row.style.transition = "all 0.3s ease";

      if (this.checked) {
        row.style.backgroundColor = "#c6f5c6";
        row.style.textDecoration = "line-through";
        row.style.color = "#555";
      } else {
        row.style.backgroundColor = "";
        row.style.textDecoration = "none";
        row.style.color = "";
      }
    });
  });


  const avatar = document.querySelector(".avatar");

  avatar.addEventListener("mouseover", function () {
    this.style.transform = "scale(1.05)";
    this.style.border = "3px solid #CAEDFF";
    this.style.transition = "all 0.3s ease";
  });

  avatar.addEventListener("mouseout", function () {
    this.style.transform = "scale(1)";
    this.style.border = "none";
  });


  const topBtn = document.createElement("button");
  topBtn.textContent = "⬆ Lên đầu trang";
  topBtn.id = "topBtn";

  Object.assign(topBtn.style, {
    position: "fixed",
    bottom: "30px",
    right: "30px",
    padding: "10px 15px",
    backgroundColor: "#D8B4F8",
    color: "#000",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    display: "none",
    boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
  });

  document.body.appendChild(topBtn);

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      topBtn.style.display = "block";
    } else {
      topBtn.style.display = "none";
    }
  });

  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
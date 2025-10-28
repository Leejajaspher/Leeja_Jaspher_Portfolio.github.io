var typed= new Typed(".text",{
    strings:["Web Developer","Frontend Developer","MERN Stack Developer"],
    typeSpeed:100,
    backSpeed:60,
    backDelay:1000,
    loop:true
});

  const readMoreLinks = document.querySelectorAll(".read");

  readMoreLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const moreInfo = link.previousElementSibling;

      if (moreInfo.style.display === "none") {
        moreInfo.style.display = "block";
        link.textContent = "Show Less";
      } else {
        moreInfo.style.display = "none";
        link.textContent = "Learn More";
      }
    });
  });

const form = document.getElementById("contactForm");
const thankyouMsg = document.getElementById("thankyouMsg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  const response = await fetch(form.action, {
    method: "POST",
    body: formData,
    headers: { "Accept": "application/json" }
  });

  if (response.ok) {
    form.reset(); // Clear inputs ✅

    thankyouMsg.classList.add("show");

    setTimeout(() => {
      thankyouMsg.classList.remove("show");
    }, 4000); // Hide after 4 seconds ✅

  } else {
    alert("❌ Failed to send message. Please try again.");
  }
});


  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".bottom-nav .nav-item");

  window.onscroll = () => {
    sections.forEach(sec => {
      let top = window.scrollY;
      let offset = sec.offsetTop - 100;
      let height = sec.offsetHeight;
      let id = sec.getAttribute("id");

      if (top >= offset && top < offset + height) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === "#" + id) {
            link.classList.add("active");
          }
        });
      }
    });
  };


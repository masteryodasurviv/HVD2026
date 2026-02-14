const container = document.getElementById("hearts-container");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.top = window.innerHeight + "px";

  heart.style.fontSize = (Math.random() * 30 + 10) + "px";

  const colors = ["#ff4d6d", "#ff99c8", "#ff006e", "#ff85a1"];
  heart.style.color = colors[Math.floor(Math.random() * colors.length)];

  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}



setInterval(createHeart, 200);

// Modal functionality
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector(".close");

const images = document.querySelectorAll(".box img");

images.forEach(img => {
  img.addEventListener("click", function() {
    modal.style.display = "block";
    modalImg.src = this.src;
  });
});

// Close when clicking X
closeBtn.onclick = function() {
  modal.style.display = "none";
};

// Close when clicking outside image
modal.onclick = function(e) {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};

const revealBtn = document.getElementById("revealBtn");
const hiddenContent = document.getElementById("hiddenContent");
const heartsContainer = document.getElementById("hearts-container");

revealBtn.addEventListener("click", function() {
  hiddenContent.style.display = "block";
  heartsContainer.style.display = "block"; // show hearts
  revealBtn.style.display = "none";
});

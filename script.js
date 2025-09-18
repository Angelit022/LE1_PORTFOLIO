function initializePage() {
  console.log("Portfolio website loaded successfully!");
  console.log("Welcome to Angelito's Portfolio - Built with HTML, CSS, and JavaScript");
}
document.addEventListener("DOMContentLoaded", initializePage);

function smoothScroll(targetId) {
  var element = document.getElementById(targetId);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}


function handleNavbarScroll() {
  var navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = "rgba(255, 255, 255, 0.95)";
    navbar.style.backdropFilter = "blur(10px)";
  } else {
    navbar.style.backgroundColor = "#ffffff";
    navbar.style.backdropFilter = "none";
  }
}
window.addEventListener("scroll", handleNavbarScroll);

function changeHeroColor() {
  var heroTitle = document.getElementById("hero-title");
  var heroSection = document.querySelector(".hero");

  var colorIndex = Math.floor(Math.random() * 4);
  var titleColor = "#008080";
  var bgColor = "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)";

  if (colorIndex === 1) {
    titleColor = "#ff6b6b";
    bgColor = "linear-gradient(135deg, #ffe0e0 0%, #ffcccb 100%)";
  } else if (colorIndex === 2) {
    titleColor = "#4ecdc4";
    bgColor = "linear-gradient(135deg, #e0f7fa 0%, #b2dfdb 100%)";
  } else if (colorIndex === 3) {
    titleColor = "#4571d1ff";
    bgColor = "linear-gradient(135deg, #e1e3feff 0%, #b3e5fc 100%)";
  }

  heroTitle.style.color = titleColor;
  heroSection.style.background = bgColor;
  smoothScroll("projects");
}



var hobbyData = {
  coding: {
    title: "Programming Languages I Know",
    description: "Here are the programming languages and technologies I'm learning and working with:",
    languages: "HTML, CSS, JavaScript, PHP, Java, C++, MySQL",
  },
  gaming: {
    title: "Gaming",
    description: "I enjoy playing mobile games, especially Call of Duty Mobile. Gaming helps me relax and connect with friends.",
  },
  "video-editing": {
    title: "Video Editing",
    description: "What started as a hobby has grown into freelance experience. I’ve edited reels for D&G Construction Inc., produced gaming highlights, and created academic videos that combine storytelling with polished visuals.",
  },
  sports: {
    title: "Sports",
    description: "Since elementary, football has been my favorite sport. It’s more than just a game for me—it’s a way to stay healthy, competitive, and connected with others.",
  }
};

function showHobbyContent(hobbyType) {
  var contentDiv = document.getElementById("hobby-content");
  var hobby = hobbyData[hobbyType];

  if (hobbyType === "coding") {
    contentDiv.innerHTML =
      "<h4>" + hobby.title + "</h4><p>" + hobby.description + "</p>" +
      '<div class="language-tags"><span class="language-tag">' + hobby.languages + "</span></div>";
  } else if (hobbyType === "gaming") {
    contentDiv.innerHTML =
      "<h4>" + hobby.title + "</h4><p>" + hobby.description + "</p>" +
      '<div class="hobby-card"><img src="images/cod.jpg" alt="Call of Duty Mobile">' +
      "<h5>Call of Duty Mobile</h5><p>My favorite mobile FPS game. I enjoy both Battle Royale and Multiplayer modes. My favorite character is Tempest Faith Warrior and RYTEC AMR is the best sniper for me. BANG! BANG! BANG!</p></div>";
  } else if (hobbyType === "video-editing") {
    contentDiv.innerHTML =
      "<h4>" + hobby.title + "</h4><p>" + hobby.description + "</p>" +
      '<div class="hobby-card"><h5>Video Editing Experience</h5><p>I’ve worked on editing cinematic projects, short reels, and client-based content. My workflow often involves CapCut for quick and efficient edits, while I use After Effects when I need to add more detailed motion graphics or effects. This mix helps me adapt to different project needs without compromising quality.</p></div>';
  } else if (hobbyType === "sports") {
    contentDiv.innerHTML =
      "<h4>" + hobby.title + "</h4><p>" + hobby.description + "</p>" +
      '<div class="hobby-card"><img src="images/football.jpg" alt="Football">' +
      "<h5>Football/Futsal</h5><p>I have been part of the BSU Lipa Futsal Team since my first year. I love being a Goal Keeper because I’m good at protecting what I value most. ❤️</p></div>";
  }

  var allTags = document.getElementsByClassName("hobby-tag");
  for (let i = 0; i < allTags.length; i++) {
    allTags[i].style.backgroundColor = "#c9edffff";
    allTags[i].style.color = "#008080";
  }

  var clickedButtons = document.querySelectorAll(".hobby-tag");
  for (let j = 0; j < clickedButtons.length; j++) {
    if (clickedButtons[j].textContent.toLowerCase().replace(" ", "-") === hobbyType) {
      clickedButtons[j].style.backgroundColor = "#008080";
      clickedButtons[j].style.color = "white";
    }
  }
}


function showContactMessage() {
  var feedback = document.getElementById("contact-feedback");
  feedback.innerHTML =
    '<p style="color: #008080;">Thanks for your interest! <br> Please send me an email or reach me on any social media platform above.</p>';

  setTimeout(() => {
    feedback.innerHTML = "";
  }, 3000);
}

function copyEmail() {
  var email = "angelitogonzales0021@gmail.com";
  var feedback = document.getElementById("contact-feedback");

  var tempTextarea = document.createElement("textarea");
  tempTextarea.value = email;
  document.body.appendChild(tempTextarea);
  tempTextarea.select();
  document.execCommand("copy");
  document.body.removeChild(tempTextarea);

  feedback.innerHTML = '<p style="color: #20b2aa;">Email copied to clipboard!</p>';

  setTimeout(() => {
    feedback.innerHTML = "";
  }, 3000);
}

function openSocialMedia(platform) {
  let urls = {
    facebook: "https://www.facebook.com/Luffyy.taro.22/",
    instagram: "https://www.instagram.com/v4ta__/",
    tiktok: "https://www.tiktok.com/@vataaaaaa",
    linkedin: "https://www.linkedin.com/in/angelito-gonzales-537a43381",
    github: "https://github.com/Angelit022",
  };

  window.open(urls[platform], "_blank");
}


function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

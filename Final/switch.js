let pages = ["history.html", "index.html", "game.html"];

document.addEventListener("keydown", function(event) {

  console.log("Key pressed:", event.key);

  if (event.target.tagName === "INPUT" ||
      event.target.tagName === "TEXTAREA") {
    return;
  }

  let currentPage = window.location.pathname.split("/").pop();

  if (currentPage === "") {
  currentPage = "index.html";
  }

  let currentIndex = pages.indexOf(currentPage);

  if (currentIndex === -1) {
    return;
  }

  if (event.key === "ArrowRight") {
    currentIndex++;

    if (currentIndex >= pages.length) {
      currentIndex = 0;
    }
  }

  else if (event.key === "ArrowLeft") {
    currentIndex--;

    if (currentIndex < 0) {
      currentIndex = pages.length - 1;
    }
  }
  else {
    return;
  }

  let nextPage = pages[currentIndex];

  if (window.location.pathname.includes("/Final/")) {
    if (nextPage === "index.html") {
      window.location.href = "../index.html";
    } else {
      window.location.href = nextPage;
    }
  } else {
    if (nextPage === "index.html") {
      window.location.href = "index.html";
    } else {
      window.location.href = "Final/" + nextPage;
    }
  }

});
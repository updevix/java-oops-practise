/**
 * Player Module
 * -------------
 * Handles video iframe loading, custom controls overlay,
 * lecture navigation, and progress persistence via localStorage.
 */

/* ===== State ===== */
let currentLectureIndex = 0;
let isLoading = false;

/* ===== DOM References (set on DOMContentLoaded) ===== */
let videoWrapper, videoLoading, lectureList, lectureDetailTitle,
    lectureDetailMeta, prevBtn, nextBtn, progressFill, progressText,
    fullscreenBtn, playerControls;

/* ===== Initialise Dashboard ===== */
function initDashboard() {
  // Auth guard
  if (!checkAuth()) return;

  // Cache DOM
  videoWrapper     = document.getElementById("videoWrapper");
  videoLoading     = document.getElementById("videoLoading");
  lectureList      = document.getElementById("lectureList");
  lectureDetailTitle = document.getElementById("lectureDetailTitle");
  lectureDetailMeta  = document.getElementById("lectureDetailMeta");
  prevBtn          = document.getElementById("prevBtn");
  nextBtn          = document.getElementById("nextBtn");
  progressFill     = document.getElementById("progressFill");
  progressText     = document.getElementById("progressText");
  fullscreenBtn    = document.getElementById("fullscreenBtn");

  // Set course name
  const courseTitle = document.getElementById("courseTitle");
  if (courseTitle) courseTitle.textContent = COURSE_NAME;

  const courseMeta = document.getElementById("courseMeta");
  if (courseMeta) courseMeta.textContent = lectures.length + " lectures • " + COURSE_INSTRUCTOR;

  // Build sidebar
  renderLectureList();

  // Restore last watched lecture
  const saved = localStorage.getItem("currentLecture");
  if (saved !== null && parseInt(saved) < lectures.length) {
    currentLectureIndex = parseInt(saved);
  }

  // Load first / saved lecture
  loadLecture(currentLectureIndex);

  // Event listeners
  if (prevBtn) prevBtn.addEventListener("click", prevLecture);
  if (nextBtn) nextBtn.addEventListener("click", nextLecture);
  if (fullscreenBtn) fullscreenBtn.addEventListener("click", toggleFullscreen);

  // Logout
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) logoutBtn.addEventListener("click", handleLogout);

  // Mobile menu
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");

  if (menuToggle) {
    menuToggle.addEventListener("click", function() {
      sidebar.classList.toggle("open");
      overlay.classList.toggle("show");
    });
  }

  if (overlay) {
    overlay.addEventListener("click", function() {
      sidebar.classList.remove("open");
      overlay.classList.remove("show");
    });
  }

  // Keyboard shortcuts
  document.addEventListener("keydown", handleKeyboard);

  updateOverallProgress();
}

/* ===== Render Sidebar Lecture List ===== */
function renderLectureList() {
  if (!lectureList) return;
  lectureList.innerHTML = "";

  lectures.forEach(function(lecture, index) {
    const li = document.createElement("li");
    li.className = "lecture-item";
    li.setAttribute("data-index", index);

    const completedLectures = getCompletedLectures();
    if (completedLectures.includes(index)) {
      li.classList.add("completed");
    }

    li.innerHTML =
      '<div class="lecture-number">' + (index + 1) + '</div>' +
      '<div class="lecture-info">' +
        '<div class="lecture-title">' + lecture.title + '</div>' +
        '<div class="lecture-duration">' + (lecture.duration || '') + '</div>' +
      '</div>' +
      '<div class="lecture-status-icon">' +
        (completedLectures.includes(index) ? '&#10003;' : '&#9654;') +
      '</div>';

    li.addEventListener("click", function() {
      loadLecture(index);
      // Close mobile sidebar
      var sidebar = document.getElementById("sidebar");
      var overlay = document.getElementById("sidebarOverlay");
      if (sidebar) sidebar.classList.remove("open");
      if (overlay) overlay.classList.remove("show");
    });

    lectureList.appendChild(li);

    // Staggered animation
    li.style.opacity = "0";
    li.style.transform = "translateX(-10px)";
    setTimeout(function() {
      li.style.transition = "opacity 0.3s ease, transform 0.3s ease";
      li.style.opacity = "1";
      li.style.transform = "translateX(0)";
    }, index * 50);
  });
}

/* ===== Load Lecture ===== */
function loadLecture(index) {
  if (index < 0 || index >= lectures.length) return;

  currentLectureIndex = index;
  localStorage.setItem("currentLecture", index);

  var lecture = lectures[index];

  // Update active class on sidebar
  var items = document.querySelectorAll(".lecture-item");
  items.forEach(function(item) {
    item.classList.remove("active");
  });
  var activeItem = document.querySelector('.lecture-item[data-index="' + index + '"]');
  if (activeItem) {
    activeItem.classList.add("active");
    // Scroll into view
    activeItem.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // Update detail section
  if (lectureDetailTitle) {
    lectureDetailTitle.textContent = "Lecture " + (index + 1) + " – " + lecture.title;
  }
  if (lectureDetailMeta) {
    lectureDetailMeta.innerHTML =
      '<span>&#128249; Lecture ' + (index + 1) + ' of ' + lectures.length + '</span>' +
      (lecture.duration ? '<span>&#9201; ' + lecture.duration + '</span>' : '') +
      '<span>&#128100; ' + COURSE_INSTRUCTOR + '</span>';
  }

  // Update nav buttons
  if (prevBtn) prevBtn.disabled = (index === 0);
  if (nextBtn) nextBtn.disabled = (index === lectures.length - 1);

  // Load video
  loadVideo(lecture);

  // Mark as visited / in-progress
  markLectureProgress(index);
}

/**
 * Build the embed URL based on the lecture source type.
 * Supports: "drive" (Google Drive) and "youtube" (YouTube Unlisted)
 */
function getEmbedUrl(lecture) {
  var source = (lecture.source || "drive").toLowerCase();
  var id = lecture.videoId;

  if (source === "youtube") {
    // YouTube nocookie embed for better privacy + disable related videos
    return "https://www.youtube-nocookie.com/embed/" + id + "?rel=0&modestbranding=1&playsinline=1";
  }
  // Default: Google Drive
  return "https://drive.google.com/file/d/" + id + "/preview";
}

/* ===== Load Video into iframe ===== */
function loadVideo(lecture) {
  if (!videoWrapper) return;

  // Show loading
  if (videoLoading) videoLoading.classList.remove("hidden");

  // Check for valid video ID
  if (!lecture.videoId || lecture.videoId.startsWith("REPLACE_WITH")) {
    var sourceLabel = (lecture.source === "youtube") ? "YouTube" : "Google Drive";
    videoWrapper.innerHTML =
      '<div class="video-placeholder">' +
        '<div class="placeholder-icon">&#127916;</div>' +
        '<div class="placeholder-text">Video not available</div>' +
        '<p style="color:#64748B;font-size:0.85rem;text-align:center;max-width:280px;">' +
          'This lecture video has not been configured yet. Please add a valid ' + sourceLabel + ' video ID in js/lectures.js.' +
        '</p>' +
      '</div>';
    if (videoLoading) videoLoading.classList.add("hidden");
    return;
  }

  var embedUrl = getEmbedUrl(lecture);

  var iframe = document.createElement("iframe");
  iframe.src = embedUrl;
  iframe.setAttribute("allow", "autoplay; encrypted-media; accelerometer; gyroscope; picture-in-picture");
  iframe.setAttribute("allowfullscreen", "true");
  iframe.setAttribute("loading", "lazy");
  iframe.setAttribute("frameborder", "0");
  iframe.title = lecture.title;

  iframe.addEventListener("load", function() {
    if (videoLoading) videoLoading.classList.add("hidden");
  });

  iframe.addEventListener("error", function() {
    videoWrapper.innerHTML =
      '<div class="video-placeholder">' +
        '<div class="placeholder-icon">&#9888;</div>' +
        '<div class="placeholder-text">Unable to load video</div>' +
        '<button class="retry-btn" onclick="loadLecture(' + currentLectureIndex + ')">Retry</button>' +
      '</div>';
    if (videoLoading) videoLoading.classList.add("hidden");
  });

  videoWrapper.innerHTML = "";
  videoWrapper.appendChild(iframe);

  // Fallback: hide loader after 8s if load event never fires
  setTimeout(function() {
    if (videoLoading) videoLoading.classList.add("hidden");
  }, 8000);
}

/* ===== Navigation ===== */
function prevLecture() {
  if (currentLectureIndex > 0) {
    loadLecture(currentLectureIndex - 1);
  }
}

function nextLecture() {
  if (currentLectureIndex < lectures.length - 1) {
    loadLecture(currentLectureIndex + 1);
  }
}

/* ===== Fullscreen ===== */
function toggleFullscreen() {
  var container = document.querySelector(".video-container");
  if (!container) return;

  if (!document.fullscreenElement) {
    container.requestFullscreen().catch(function() {});
  } else {
    document.exitFullscreen();
  }
}

/* ===== Keyboard Shortcuts ===== */
function handleKeyboard(e) {
  // Don't intercept if typing in an input
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

  switch (e.key) {
    case "ArrowLeft":
      if (e.shiftKey) prevLecture();
      break;
    case "ArrowRight":
      if (e.shiftKey) nextLecture();
      break;
    case "f":
    case "F":
      toggleFullscreen();
      break;
  }
}

/* ===== Progress Tracking ===== */
function getCompletedLectures() {
  try {
    var data = JSON.parse(localStorage.getItem("completedLectures") || "[]");
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}

function markLectureProgress(index) {
  var completed = getCompletedLectures();
  if (!completed.includes(index)) {
    completed.push(index);
    localStorage.setItem("completedLectures", JSON.stringify(completed));
  }
  updateOverallProgress();
  renderLectureList();
  // Re-apply active class
  var activeItem = document.querySelector('.lecture-item[data-index="' + index + '"]');
  if (activeItem) activeItem.classList.add("active");
}

function updateOverallProgress() {
  var completed = getCompletedLectures();
  var percent = Math.round((completed.length / lectures.length) * 100);
  if (progressFill) progressFill.style.width = percent + "%";
  if (progressText) progressText.textContent = percent + "% Complete";
}

/* ===== Mark as Complete Button ===== */
function markCurrentComplete() {
  markLectureProgress(currentLectureIndex);
  // Auto-advance to next lecture
  if (currentLectureIndex < lectures.length - 1) {
    setTimeout(function() {
      loadLecture(currentLectureIndex + 1);
    }, 500);
  }
}

/* ===== Speed Control ===== */
function handleSpeedChange(select) {
  // Note: Speed control works natively for YouTube embeds via their player.
  // For Google Drive iframes, speed control is limited by iframe sandboxing.
  var speed = parseFloat(select.value);
  console.log("Playback speed set to:", speed + "x");
}

/* ===== Init on DOM Ready ===== */
document.addEventListener("DOMContentLoaded", initDashboard);

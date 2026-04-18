(function () {
	"use strict";
  
	// Time : updates every 1000ms
  
	const timeEl = document.getElementById("user-time");
  
	function updateTime() {
	  if (!timeEl) return;
	  const now = Date.now();
	  timeEl.textContent = now;
	  timeEl.setAttribute("datetime", new Date(now).toISOString());
	}
  
	// Avatar upload
  
	const avatarImg    = document.getElementById("avatar-img");
	const avatarUpload = document.getElementById("avatar-upload");
  
	function handleAvatarUpload(e) {
	  const file = e.target.files && e.target.files[0];
	  if (!file) return;
  
	  // Validate it is an image
	  if (!file.type.startsWith("image/")) return;
  
	  const reader = new FileReader();
  
	  reader.onload = function (event) {
		avatarImg.src = event.target.result;
		avatarImg.alt = "Uploaded profile photo";
	  };
  
	  reader.readAsDataURL(file);
	}
  
	if (avatarUpload) {
	  avatarUpload.addEventListener("change", handleAvatarUpload);
	}
  
	// Allow keyboard activation of upload label
	const uploadLabel = document.querySelector(".avatar-upload-label");
	if (uploadLabel) {
	  uploadLabel.addEventListener("keydown", function (e) {
		if (e.key === "Enter" || e.key === " ") {
		  e.preventDefault();
		  avatarUpload.click();
		}
	  });
	  // Make label focusable
	  uploadLabel.setAttribute("tabindex", "0");
	}
  
	// Init
  
	function init() {
	  updateTime();
	  setInterval(updateTime, 1000);
	}
  
	document.readyState === "loading"
	  ? document.addEventListener("DOMContentLoaded", init)
	  : init();
  
  })();
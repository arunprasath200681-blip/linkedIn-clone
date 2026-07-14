// -----------------------------
// Common Elements
// -----------------------------

const toast = document.getElementById("toast");

let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.remove("hidden");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.add("hidden");
    }, 2200);
}

// -----------------------------
// Navbar Active Buttons
// -----------------------------

const normalNavButtons = document.querySelectorAll(
    ".nav-item[data-nav]"
);

normalNavButtons.forEach((button) => {
    button.addEventListener("click", () => {
        normalNavButtons.forEach((item) => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const sectionName = button.dataset.nav;

        showToast(
            `${sectionName.charAt(0).toUpperCase() +
            sectionName.slice(1)} selected`
        );

        closeAllDropdowns();
    });
});

// -----------------------------
// Notifications Dropdown
// -----------------------------

const notificationButton =
    document.getElementById("notificationButton");

const notificationDropdown =
    document.getElementById("notificationDropdown");

const notificationBadge =
    document.getElementById("notificationBadge");

const notificationItems =
    document.querySelectorAll(".notification-item");

const notificationTabs =
    document.querySelectorAll(".notification-tab");

const markAllReadButton =
    document.getElementById("markAllReadButton");

const emptyNotificationMessage =
    document.getElementById("emptyNotificationMessage");

function updateNotificationBadge() {
    const unreadNotifications =
        document.querySelectorAll(
            ".notification-item.unread"
        ).length;

    if (unreadNotifications === 0) {
        notificationBadge.classList.add("hidden");
    } else {
        notificationBadge.classList.remove("hidden");
        notificationBadge.textContent = unreadNotifications;
    }
}

notificationButton.addEventListener("click", (event) => {
    event.stopPropagation();

    const shouldOpen =
        notificationDropdown.classList.contains("hidden");

    closeAllDropdowns();

    if (shouldOpen) {
        notificationDropdown.classList.remove("hidden");
        notificationButton.classList.add("dropdown-open");
    }
});

notificationDropdown.addEventListener("click", (event) => {
    event.stopPropagation();
});

notificationItems.forEach((item) => {
    item.addEventListener("click", () => {
        item.classList.remove("unread");

        const unreadDot = item.querySelector(".unread-dot");

        if (unreadDot) {
            unreadDot.remove();
        }

        updateNotificationBadge();
        applyNotificationFilter();
    });
});

markAllReadButton.addEventListener("click", () => {
    notificationItems.forEach((item) => {
        item.classList.remove("unread");

        const unreadDot = item.querySelector(".unread-dot");

        if (unreadDot) {
            unreadDot.remove();
        }
    });

    updateNotificationBadge();
    applyNotificationFilter();

    showToast("All notifications marked as read");
});

notificationTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        notificationTabs.forEach((item) => {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        applyNotificationFilter();
    });
});

function applyNotificationFilter() {
    const activeTab = document.querySelector(
        ".notification-tab.active"
    );

    const selectedFilter = activeTab.dataset.filter;

    let visibleCount = 0;

    notificationItems.forEach((item) => {
        if (
            selectedFilter === "all" ||
            item.classList.contains("unread")
        ) {
            item.classList.remove("hidden");
            visibleCount++;
        } else {
            item.classList.add("hidden");
        }
    });

    if (
        selectedFilter === "unread" &&
        visibleCount === 0
    ) {
        emptyNotificationMessage.classList.remove("hidden");
    } else {
        emptyNotificationMessage.classList.add("hidden");
    }
}

updateNotificationBadge();

// -----------------------------
// Me Profile Dropdown
// -----------------------------

const meButton = document.getElementById("meButton");

const profileDropdown =
    document.getElementById("profileDropdown");

const viewProfileButton =
    document.getElementById("viewProfileButton");

const signOutButton =
    document.getElementById("signOutButton");

meButton.addEventListener("click", (event) => {
    event.stopPropagation();

    const shouldOpen =
        profileDropdown.classList.contains("hidden");

    closeAllDropdowns();

    if (shouldOpen) {
        profileDropdown.classList.remove("hidden");
        meButton.classList.add("dropdown-open");
    }
});

profileDropdown.addEventListener("click", (event) => {
    event.stopPropagation();
});

profileDropdown
    .querySelectorAll(".dropdown-section button")
    .forEach((button) => {
        button.addEventListener("click", () => {
            showToast(`${button.textContent.trim()} selected`);
            closeAllDropdowns();
        });
    });

signOutButton.addEventListener("click", () => {
    closeAllDropdowns();
    showToast("Demo sign out successful");
});

// -----------------------------
// Close Dropdowns
// -----------------------------

function closeAllDropdowns() {
    notificationDropdown.classList.add("hidden");
    profileDropdown.classList.add("hidden");

    notificationButton.classList.remove("dropdown-open");
    meButton.classList.remove("dropdown-open");
}

document.addEventListener("click", closeAllDropdowns);

// -----------------------------
// Profile Modal
// -----------------------------

const profileModal =
    document.getElementById("profileModal");

const closeProfileModalButton =
    document.getElementById("closeProfileModal");

const editProfileButton =
    document.getElementById("editProfileButton");

viewProfileButton.addEventListener("click", () => {
    closeAllDropdowns();
    profileModal.classList.remove("hidden");
});

closeProfileModalButton.addEventListener("click", () => {
    profileModal.classList.add("hidden");
});

profileModal.addEventListener("click", (event) => {
    if (event.target === profileModal) {
        profileModal.classList.add("hidden");
    }
});

editProfileButton.addEventListener("click", () => {
    showToast("Edit profile selected");
});

// -----------------------------
// Show More / Show Less
// -----------------------------

document
    .querySelectorAll(".show-more-button")
    .forEach((button) => {
        button.addEventListener("click", () => {
            const postText = button.closest(".post-text");

            const extraText =
                postText.querySelector(".extra-text");

            extraText.classList.toggle("hidden");

            button.textContent =
                extraText.classList.contains("hidden")
                    ? "...see more"
                    : "see less";
        });
    });

// -----------------------------
// Like Buttons
// -----------------------------

function activateLikeButtons() {
    const likeButtons =
        document.querySelectorAll(".like-button");

    likeButtons.forEach((button) => {
        if (button.dataset.activated === "true") {
            return;
        }

        button.dataset.activated = "true";

        button.addEventListener("click", () => {
            const postCard =
                button.closest(".post-card");

            const likeCountElement =
                postCard.querySelector(".like-count");

            const icon = button.querySelector("i");
            const text = button.querySelector("span");

            let likeCount =
                Number(likeCountElement.textContent);

            button.classList.toggle("liked");

            if (button.classList.contains("liked")) {
                likeCount++;

                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");

                text.textContent = "Liked";
            } else {
                likeCount--;

                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");

                text.textContent = "Like";
            }

            likeCountElement.textContent = likeCount;
        });
    });
}

activateLikeButtons();

// -----------------------------
// Comment Buttons
// -----------------------------

function activateCommentButtons() {
    const commentButtons =
        document.querySelectorAll(".comment-button");

    commentButtons.forEach((button) => {
        if (button.dataset.activated === "true") {
            return;
        }

        button.dataset.activated = "true";

        button.addEventListener("click", () => {
            const postCard =
                button.closest(".post-card");

            const commentArea =
                postCard.querySelector(".comment-area");

            commentArea.classList.toggle("hidden");

            if (!commentArea.classList.contains("hidden")) {
                commentArea.querySelector("input").focus();
            }
        });
    });
}

activateCommentButtons();

// -----------------------------
// Repost and Send Buttons
// -----------------------------

function activateActionButtons() {
    document
        .querySelectorAll(".repost-button")
        .forEach((button) => {
            if (button.dataset.activated === "true") {
                return;
            }

            button.dataset.activated = "true";

            button.addEventListener("click", () => {
                showToast("Post reposted successfully");
            });
        });

    document
        .querySelectorAll(".send-button")
        .forEach((button) => {
            if (button.dataset.activated === "true") {
                return;
            }

            button.dataset.activated = "true";

            button.addEventListener("click", () => {
                showToast("Post sent successfully");
            });
        });
}

activateActionButtons();

// -----------------------------
// Follow Button
// -----------------------------

const followButton =
    document.querySelector(".follow-button");

followButton.addEventListener("click", () => {
    followButton.classList.toggle("following");

    if (followButton.classList.contains("following")) {
        followButton.innerHTML = `
            <i class="fa-solid fa-check"></i>
            <span>Following</span>
        `;

        showToast("You are now following this page");
    } else {
        followButton.innerHTML = `
            <i class="fa-solid fa-plus"></i>
            <span>Follow</span>
        `;

        showToast("You unfollowed this page");
    }
});

// -----------------------------
// LinkedIn News
// -----------------------------

const showNewsButton =
    document.getElementById("showNewsButton");

const extraNewsItems =
    document.querySelectorAll(".extra-news");

showNewsButton.addEventListener("click", () => {
    extraNewsItems.forEach((newsItem) => {
        newsItem.classList.toggle("hidden");
    });

    const newsHidden =
        extraNewsItems[0].classList.contains("hidden");

    showNewsButton.innerHTML = newsHidden
        ? `
            Show more
            <i class="fa-solid fa-chevron-down"></i>
        `
        : `
            Show less
            <i class="fa-solid fa-chevron-up"></i>
        `;
});

// -----------------------------
// Create Post Modal
// -----------------------------

const postModal =
    document.getElementById("postModal");

const openPostModalButton =
    document.getElementById("openPostModal");

const closePostModalButton =
    document.getElementById("closePostModal");

const postTextArea =
    document.getElementById("postText");

const publishPostButton =
    document.getElementById("publishPostButton");

const newPostsContainer =
    document.getElementById("newPostsContainer");

openPostModalButton.addEventListener("click", () => {
    closeAllDropdowns();

    postModal.classList.remove("hidden");
    postTextArea.focus();
});

function closePostModal() {
    postModal.classList.add("hidden");
}

closePostModalButton.addEventListener(
    "click",
    closePostModal
);

postModal.addEventListener("click", (event) => {
    if (event.target === postModal) {
        closePostModal();
    }
});

postTextArea.addEventListener("input", () => {
    publishPostButton.disabled =
        postTextArea.value.trim().length === 0;
});

publishPostButton.addEventListener("click", () => {
    const postContent =
        postTextArea.value.trim();

    if (postContent === "") {
        return;
    }

    const newPost =
        document.createElement("article");

    newPost.className =
        "post-card searchable-post";

    newPost.innerHTML = `
        <div class="post-header">

            <img
                src="https://i.pravatar.cc/100?img=12"
                alt="Arun Prasath"
            >

            <div class="post-user-info">

                <h3>Arun Prasath</h3>

                <p>
                    Java Full Stack Developer |
                    B.Sc Computer Science
                </p>

                <span>
                    Just now •
                    <i class="fa-solid fa-earth-americas"></i>
                </span>

            </div>

            <button class="more-button">
                <i class="fa-solid fa-ellipsis"></i>
            </button>

        </div>

        <div class="post-content">

            <p class="post-text">
                ${escapeHTML(postContent)}
            </p>

        </div>

        <div class="post-engagement">

            <div class="reaction-count">

                <span>👍</span>

                <p>
                    <span class="like-count">0</span>
                    reactions
                </p>

            </div>

            <p>0 comments • 0 reposts</p>

        </div>

        <div class="reaction-bar">

            <button class="like-button">

                <i class="fa-regular fa-thumbs-up"></i>
                <span>Like</span>

            </button>

            <button class="comment-button">

                <i class="fa-regular fa-comment"></i>
                <span>Comment</span>

            </button>

            <button class="repost-button">

                <i class="fa-solid fa-retweet"></i>
                <span>Repost</span>

            </button>

            <button class="send-button">

                <i class="fa-solid fa-paper-plane"></i>
                <span>Send</span>

            </button>

        </div>

        <div class="comment-area hidden">

            <img
                src="https://i.pravatar.cc/100?img=12"
                alt="Profile"
            >

            <input
                type="text"
                placeholder="Add a comment..."
            >

        </div>
    `;

    newPostsContainer.prepend(newPost);

    activateLikeButtons();
    activateCommentButtons();
    activateActionButtons();

    postTextArea.value = "";
    publishPostButton.disabled = true;

    closePostModal();

    showToast("Your post was published");
});

function escapeHTML(text) {
    const temporaryElement =
        document.createElement("div");

    temporaryElement.textContent = text;

    return temporaryElement.innerHTML.replace(
        /\n/g,
        "<br>"
    );
}

// -----------------------------
// Search Posts
// -----------------------------

const searchInput =
    document.getElementById("searchInput");

const noResults =
    document.getElementById("noResults");

searchInput.addEventListener("input", () => {
    const searchValue =
        searchInput.value.toLowerCase().trim();

    const posts =
        document.querySelectorAll(".searchable-post");

    let visiblePosts = 0;

    posts.forEach((post) => {
        const postContent =
            post.textContent.toLowerCase();

        if (postContent.includes(searchValue)) {
            post.style.display = "block";
            visiblePosts++;
        } else {
            post.style.display = "none";
        }
    });

    if (
        visiblePosts === 0 &&
        searchValue !== ""
    ) {
        noResults.classList.remove("hidden");
    } else {
        noResults.classList.add("hidden");
    }
});

// -----------------------------
// Escape Key
// -----------------------------

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeAllDropdowns();
        closePostModal();
        profileModal.classList.add("hidden");
    }
});
const ideaContainer = document.getElementById("ideaContainer");
const emptyState = document.getElementById("emptyState");
const form = document.getElementById("ideaForm");

function getIdeas() {
  return JSON.parse(localStorage.getItem("ideas")) || [];
}

function saveIdeas(ideas) {
  localStorage.setItem("ideas", JSON.stringify(ideas));
}

function renderIdeas() {
  if (!ideaContainer) return;

  const ideas = getIdeas();
  ideaContainer.innerHTML = "";

  if (ideas.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  ideas.forEach((idea, index) => {
    const card = document.createElement("div");
    card.className = "idea-card";

    card.innerHTML = `
      <h3>${idea.title}</h3>
      <p>${idea.description}</p>

      <div class="tags">
        ${idea.tags
          .split(",")
          .map(tag => `<span class="tag">${tag.trim()}</span>`)
          .join("")}
      </div>

      <div class="actions">
        <button class="action-btn like" onclick="likeIdea(${index})">
          👍 ${idea.likes}
        </button>
        <button class="action-btn comment" onclick="addComment(${index})">
          💬 Comment
        </button>
        <button class="action-btn edit" onclick="editIdea(${index})">
          ✏️📝 Edit
        </button>
        <button class="action-btn delete" onclick="deleteIdea(${index})">
           🗑️🚮Delete
        </button>
      </div>

      <div class="comments">
        ${idea.comments.map(c => `<p>• ${c}</p>`).join("")}
      </div>
    `;

    ideaContainer.appendChild(card);
  });
}

/* ---------- Add Idea ---------- */
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();

    const idea = {
      title: title.value.trim(),
      description: description.value.trim(),
      tags: tags.value || "",
      category: category.value,
      likes: 0,
      comments: [],
    };

    const ideas = getIdeas();
    ideas.push(idea);
    saveIdeas(ideas);

    alert("Idea added successfully");
    window.location.href = "dashboard.html";
  });
}

function likeIdea(index) {
  const ideas = getIdeas();
  ideas[index].likes++;
  saveIdeas(ideas);
  renderIdeas();
}

function deleteIdea(index) {
  const ideas = getIdeas();
  ideas.splice(index, 1);
  saveIdeas(ideas);
  renderIdeas();
}

function addComment(index) {
  const comment = prompt("Enter your comment:");
  if (!comment) return;

  const ideas = getIdeas();
  ideas[index].comments.push(comment);
  saveIdeas(ideas);
  renderIdeas();
}

function editIdea(index) {
  const ideas = getIdeas();
  const newTitle = prompt("Edit title:", ideas[index].title);
  const newDesc = prompt("Edit description:", ideas[index].description);

  if (newTitle && newDesc) {
    ideas[index].title = newTitle;
    ideas[index].description = newDesc;
    saveIdeas(ideas);
    renderIdeas();
  }
}

renderIdeas();

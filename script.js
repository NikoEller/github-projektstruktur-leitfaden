const copyButtons = document.querySelectorAll("[data-copy]");
const username = window.location.hostname.split(".")[0];
const repo = window.location.pathname.split("/").filter(Boolean)[0];

if (window.location.hostname.endsWith("github.io") && username && repo) {
  const repoBase = `https://github.com/${username}/${repo}`;

  document.querySelectorAll("[data-repo-path]").forEach((link) => {
    const path = link.getAttribute("data-repo-path");
    link.href = `${repoBase}/blob/main/${path}`;
  });
}

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const text = button.getAttribute("data-copy") || "";

    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Kopiert";
      button.dataset.copied = "true";

      window.setTimeout(() => {
        button.textContent = "Kopieren";
        button.dataset.copied = "false";
      }, 1600);
    } catch {
      button.textContent = "Nicht kopiert";

      window.setTimeout(() => {
        button.textContent = "Kopieren";
      }, 1600);
    }
  });
});

function convertMarkdown() {
  const input = document.getElementById("markdown-input").value;

  const lines = input.split("\n");

  const converted = lines.map((line) => {
    line = line.replace(/^[ \t]*### (.+)$/,    "<h3>$1</h3>");
    line = line.replace(/^[ \t]*## (.+)$/,     "<h2>$1</h2>");
    line = line.replace(/^[ \t]*# (.+)$/,      "<h1>$1</h1>");

    line = line.replace(/^[ \t]*> (.+)$/, "<blockquote>$1</blockquote>");

    line = line.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2">');

    line = line.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

    line = line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    line = line.replace(/__(.+?)__/g,     "<strong>$1</strong>");

    line = line.replace(/\*(.+?)\*/g, "<em>$1</em>");
    line = line.replace(/_(.+?)_/g,   "<em>$1</em>");

    return line;
  });

  return converted.join("\n");
}

// ================================================ 

const markdownInput = document.getElementById("markdown-input");
const htmlOutput    = document.getElementById("html-output");
const preview       = document.getElementById("preview");
const copyBtn       = document.getElementById("copy-btn");
const clearBtn      = document.getElementById("clear-btn");

// ================================================ 

markdownInput.addEventListener("input", () => {
  const html = convertMarkdown();

  htmlOutput.textContent = html;

  preview.innerHTML = html;
});

// ================================================ 

copyBtn.addEventListener("click", () => {
  const html = htmlOutput.textContent;
  if (!html.trim()) return;

  navigator.clipboard.writeText(html).then(() => {
    showToast("HTML copied!");
  });
});

// ================================================ 

clearBtn.addEventListener("click", () => {
  markdownInput.value = "";
  htmlOutput.textContent = "";
  preview.innerHTML = "";
  markdownInput.focus();
});

// ================================================ 

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

// ================================================ 

const starterMarkdown = `# Welcome to Markdown Converter

## What can it do?

### Inline formatting

This is **bold text** and this is __also bold__.
This is *italic text* and this is _also italic_.

### Links & Images

[Visit MDN](https://developer.mozilla.org)

![A placeholder image](https://placehold.co/300x120?text=Image)

### Blockquote

> The best way to learn is by doing.
`;

markdownInput.value = starterMarkdown;
// Trigger the initial render
markdownInput.dispatchEvent(new Event("input"));
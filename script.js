const input = document.getElementById("markdownInput");
const output = document.getElementById("previewOutput");

// Load saved text
window.onload = () => {
  const saved = localStorage.getItem("markdownText");
  if(saved){
    input.value = saved;
    updatePreview();
  }
};

// live typing preview
input.addEventListener("input", () => {
  updatePreview();
  localStorage.setItem("markdownText", input.value);
});

// MARKDOWN TO HTML (simple beginner logic)
function updatePreview(){

  let text = input.value;

  // headings
  text = text.replace(/^### (.*$)/gim,"<h3>$1</h3>");
  text = text.replace(/^## (.*$)/gim,"<h2>$1</h2>");
  text = text.replace(/^# (.*$)/gim,"<h1>$1</h1>");

  // bold & italic
  text = text.replace(/\*\*(.*?)\*\*/gim,"<b>$1</b>");
  text = text.replace(/\*(.*?)\*/gim,"<i>$1</i>");

  // list
  text = text.replace(/^- (.*$)/gim,"<li>$1</li>");

  // links
  text = text.replace(/\[(.*?)\]\((.*?)\)/gim,
    "<a href='$2' target='_blank'>$1</a>");

  // code
  text = text.replace(/`(.*?)`/gim,"<code>$1</code>");

  // quote
  text = text.replace(/^> (.*$)/gim,"<blockquote>$1</blockquote>");

  output.innerHTML = text;
}

// CLEAR EDITOR
function clearEditor(){
  input.value = "";
  updatePreview();
  localStorage.removeItem("markdownText");
}

// PREVIEW MODE
function togglePreview(){
  document.querySelector(".editor").classList.toggle("hide");
}

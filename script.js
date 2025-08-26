const box = document.getElementById("box");
const lis = document.getElementsByTagName("li");
const btn = document.getElementById("btn");
for (const li of lis) {
  li.addEventListener("click", () => {
    const words = li.textContent.split(" - ");
    box.textContent = words[0];
    box.style.width = words[1];
  });
}
btn.addEventListener("click", () => {
  if (btn.textContent === "to uppercase") {
    btn.textContent = "to lowercase";
    box.style.textTransform = "uppercase";
  } else {
    btn.textContent = "to uppercase";
    box.style.textTransform = "lowercase";
  }
});

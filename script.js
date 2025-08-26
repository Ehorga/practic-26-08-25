const box = document.getElementById("box");
const lies = document.getElementsByTagName("li");
console.log(lies);
for (const li of lies) {
  li.addEventListener("click", () => {
    // console.log(li.textContent.split(" - "));
    const words = li.textContent.split(" - ");
    box.textContent = words[0];
    box.style.backgroundColor = words[1];
    for (const li of lies) {
      li.style.backgroundColor = "";
    }
    li.style.backgroundColor = words[1];
  });
}

function add() {
  let input = document.getElementById("in");
  let list = document.getElementById("list");

  let text = input.value;

  if (text === "") return;

  let li = document.createElement("li");
  li.textContent = text;

  
  let done = document.createElement("button");
  done.textContent = "Done";

  done.onclick = function () {
    li.style.textDecoration = "line-through";
  };

  
  let del = document.createElement("button");
  del.textContent = "Delete";

  del.onclick = function () {
    li.remove();
  };

  li.appendChild(done);
  li.appendChild(del);

  list.appendChild(li);

  input.value = "";
}

let activity = document.getElementById("activity");
let add = document.getElementById("add");
let list = document.getElementById("list");

add.onclick = function() {

    if (activity.value.trim() !== "") {

        let li = document.createElement("li");
        li.textContent = activity.value;

        let del = document.createElement("button");
        del.textContent = "X";
        del.className = "delete";

        del.onclick = function() {
            li.remove();
        };

        li.appendChild(del);
        list.appendChild(li);

        activity.value = "";
    }

};
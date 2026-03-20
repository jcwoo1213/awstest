//get.js

// const fruits = ["Apple", "Banana", "Melon"];
// const ul = document.createElement("ul");

// fruits.forEach((fruit) => {
//   const li = document.createElement("li");
//   li.innerText = fruit;
//   ul.appendChild(li);
// });
function localDateTimeString(date) {
  return (
    new Date(date).toLocaleDateString() +
    " " +
    new Date(date).toLocaleTimeString()
  );
}
const delete_board = async (e) => {
  console.log(e.target.dataset.no);
  const result = await fetch(
    `http://localhost:3000/board/${e.target.dataset.no}`,
    {
      method: "DELETE",
    },
  )
    .then((res) => res.json())
    .then((res) => {
      console.log(res);
    });
  await getBoardList();
};
// document.querySelector("#show").append(ul);
const host = "localhost:3000";
const getBoardList = async () => {
  fetch(`http://localhost:3000/board`)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      document.querySelector("#blist").innerHTML = "";
      data.forEach((board) => {
        const tr = document.createElement("tr");
        for (let prop of ["no", "title", "writer", "regdate"]) {
          const td = document.createElement("td");
          if (prop != "regdate") {
            td.innerText = board[prop];
          } else {
            td.innerText = localDateTimeString(board[prop]);
          }

          tr.append(td);
        }
        const td = document.createElement("td");
        const button = document.createElement("button");
        button.innerText = "삭제";
        button.setAttribute("data-no", board.no);
        button.addEventListener("click", delete_board);
        td.appendChild(button);
        tr.appendChild(td);
        tr.addEventListener("click", getBoard);
        tr.setAttribute("data-no", board.no);

        document
          .querySelector("#blist")
          .insertAdjacentElement("afterbegin", tr);
      });
    });
};
const submit = async () => {
  const title = document.querySelector("#title").value || "";
  const writer = document.querySelector("#writer").value || "";
  const content = document.querySelector("#content").value || "";
  const result = await fetch("http://localhost:3000/board", {
    method: "post",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, writer, content }),
  }).then((res) => res.json());
  console.log(result);
  await getBoardList();
};
const getBoard = async (e) => {
  const no = e.currentTarget.dataset.no;
  const result = await fetch(`http://localhost:3000/board/${no}`).then((res) =>
    res.json(),
  );
  console.log(result);
  document.querySelector("#selTitle").value = result.title;
  document.querySelector("#selNo").value = result.no;
  document.querySelector("#selContent").value = result.content;
  document.querySelector("#selWriter").value = result.writer;
  document.querySelector("#selRegdate").value = result.regdate;
};
getBoardList();

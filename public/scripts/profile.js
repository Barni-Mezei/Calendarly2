async function getList() {
    const response = await fetch("./api/friendslist");
    let data = await response.json();
    return data;
}

function displayList(data) {
    const listContainer = document.getElementById("currentFriendList");
    data.forEach((friend) => {
        for (let i = 0; i < 2; i++) {
            const listItem = document.createElement("div");
            listItem.classList.add("list-item");
            const paragraph = document.createElement("p");
            paragraph.textContent = friend.username;
            listItem.appendChild(paragraph);
            listContainer.appendChild(listItem);
        }
    });

}

getList().then((data) => {
    displayList(data);
    console.log(data[3]);
}); 
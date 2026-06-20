function addBook() {
    let book = document.getElementById("bookName").value;

    if (book === "") {
        alert("Please enter a book name");
        return;
    }

    let li = document.createElement("li");
    li.textContent = book;

    document.getElementById("bookList").appendChild(li);

    document.getElementById("bookName").value = "";
}

function issueBook() {
    alert("Book Issued Successfully");
}

function returnBook() {
    alert("Book Returned Successfully");
}
// ========================================
// CAMPUS LIBRARY - BOOK SEARCH
// Search books using Book ID
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("search-id");
    const searchButton = document.getElementById("search-button");
    const searchResult = document.getElementById("search-result");

    // Search for a book when the button is clicked
    searchButton.addEventListener("click", function () {

        const searchId = searchInput.value.trim();

        // Check whether Book ID is entered
        if (searchId === "") {

            searchResult.textContent = "Please enter a Book ID.";
            return;
        }

        // Find the book in the existing shared collection
        const foundBook = window.libraryBooks.find(
            book => book.id === searchId
        );

        // Clear previous search results
        searchResult.replaceChildren();

        // Display message if book is not found
        if (!foundBook) {

            searchResult.textContent = "No book found with this ID.";
            return;
        }

        // Create a result card
        const card = document.createElement("div");
        card.className = "book-card";

        const title = document.createElement("h3");
        title.textContent = foundBook.title;

        const author = document.createElement("p");
        author.textContent = "Author: " + foundBook.author;

        const id = document.createElement("p");
        id.textContent = "Book ID: " + foundBook.id;

        const status = document.createElement("p");
        status.textContent = foundBook.available
            ? "Status: Available"
            : "Status: Issued";

        card.append(title, author, id, status);

        searchResult.appendChild(card);

    });

});
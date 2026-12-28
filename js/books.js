
// ========================================
// CAMPUS LIBRARY - BOOK MANAGEMENT
// Add Book and Display Books
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    const addBookForm = document.getElementById("add-book-form");
    const bookList = document.getElementById("book-list");
    const formMessage = document.getElementById("form-message");

    // Load previously saved books
    window.libraryBooks = JSON.parse(
        localStorage.getItem("campusLibraryBooks") || "[]"
    );

    // Save books in browser storage
    window.saveBooks = function () {
        localStorage.setItem(
            "campusLibraryBooks",
            JSON.stringify(window.libraryBooks)
        );
    };


    // Display all books
    window.renderBooks = function () {

        bookList.replaceChildren();

        const books = window.libraryBooks;

        // Update dashboard statistics
        document.getElementById("total-books").textContent =
            books.length;

        document.getElementById("available-books").textContent =
            books.filter(book => book.available).length;

        document.getElementById("issued-books").textContent =
            books.filter(book => !book.available).length;

        document.getElementById("book-count").textContent =
            books.length + (books.length === 1 ? " Book" : " Books");


        // Display message if there are no books
        if (books.length === 0) {

            const emptyState = document.createElement("div");
            emptyState.className = "empty-state";

            const icon = document.createElement("span");
            icon.textContent = "📚";

            const heading = document.createElement("h3");
            heading.textContent = "No books added yet";

            const description = document.createElement("p");
            description.textContent =
                "Start building your library collection.";

            emptyState.append(icon, heading, description);
            bookList.appendChild(emptyState);

            return;
        }


        // Create a card for every book
        books.forEach(function (book) {

            const card = document.createElement("div");
            card.className = "book-card";

            const cover = document.createElement("div");
            cover.className = "book-cover";
            cover.textContent = "📖";

            const title = document.createElement("h3");
            title.textContent = book.title;

            const author = document.createElement("p");
            author.textContent = "By " + book.author;

            const bookId = document.createElement("p");
            bookId.textContent = "Book ID: " + book.id;

            const price = document.createElement("p");
            price.className = "book-price";
            price.textContent =
                "₹" + Number(book.price).toFixed(2);

            const status = document.createElement("span");

            status.className = book.available
                ? "availability"
                : "availability issued";

            status.textContent = book.available
                ? "Available"
                : "Issued";

            card.append(
                cover,
                title,
                author,
                bookId,
                price,
                status
            );

            bookList.appendChild(card);

        });

    };


    // Add a new book
    addBookForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const id = document.getElementById("book-id").value.trim();

        const title = document.getElementById("book-title").value.trim();

        const author = document.getElementById("book-author").value.trim();

        const price = document.getElementById("book-price").value;

        // Check for duplicate Book ID
        const existingBook = window.libraryBooks.find(
            book => book.id === id
        );

        if (existingBook) {

            formMessage.textContent =
                "A book with this ID already exists!";

            formMessage.style.color = "red";

            return;
        }

        // Create a new book object
        const newBook = {
            id: id,
            title: title,
            author: author,
            price: Number(price),
            available: true
        };

        // Add book to the collection
        window.libraryBooks.push(newBook);

        // Save and update the display
        window.saveBooks();
        window.renderBooks();

        // Show success message
        formMessage.textContent =
            "Book added successfully!";

        formMessage.style.color = "green";

        // Clear the form
        addBookForm.reset();

    });


    // Display saved books when website opens
    window.renderBooks();

});

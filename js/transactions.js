// ========================================
 // CAMPUS LIBRARY - BOOK TRANSACTIONS
 // Issue Book and Return Book
 // ========================================

document.addEventListener("DOMContentLoaded", function () {

    const transactionInput =
        document.getElementById("transaction-id");

    const issueButton =
        document.getElementById("issue-button");

    const returnButton =
        document.getElementById("return-button");

    const transactionMessage =
        document.getElementById("transaction-message");


    // Display transaction messages
    function showMessage(message, color) {

        transactionMessage.textContent = message;
        transactionMessage.style.color = color;

    }


    // Find a book using its ID
    function findBook(bookId) {

        return window.libraryBooks.find(
            book => book.id === bookId
        );

    }


    // Issue Book
    issueButton.addEventListener("click", function () {

        const bookId = transactionInput.value.trim();

        // Check for empty input
        if (bookId === "") {

            showMessage("Please enter a Book ID.", "red");
            return;

        }

        const book = findBook(bookId);

        // Check whether book exists
        if (!book) {

            showMessage("Book not found!", "red");
            return;

        }

        // Check whether book is already issued
        if (!book.available) {

            showMessage("This book is already issued!", "red");
            return;

        }

        // Update book availability
        book.available = false;

        // Save changes and refresh dashboard
        window.saveBooks();
        window.renderBooks();

        showMessage(
            "Book issued successfully: " + book.title,
            "green"
        );

        transactionInput.value = "";

    });


    // Return Book
    returnButton.addEventListener("click", function () {

        const bookId = transactionInput.value.trim();

        // Check for empty input
        if (bookId === "") {

            showMessage("Please enter a Book ID.", "red");
            return;

        }

        const book = findBook(bookId);

        // Check whether book exists
        if (!book) {

            showMessage("Book not found!", "red");
            return;

        }

        // Check whether book is already available
        if (book.available) {

            showMessage("This book is not currently issued!", "red");
            return;

        }

        // Update book availability
        book.available = true;

        // Save changes and refresh dashboard
        window.saveBooks();
        window.renderBooks();

        showMessage(
            "Book returned successfully: " + book.title,
            "green"
        );

        transactionInput.value = "";

    });

});
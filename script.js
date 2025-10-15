// Wait for the HTML document to be fully loaded before running the script.
document.addEventListener('DOMContentLoaded', () => {

  // Use the fetch API to get the local book.xml file.
  fetch('book.xml')
    .then(response => response.text()) // Convert the response into plain text.
    .then(xmlText => {
      // Create a new DOMParser instance to parse the XML text.
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlText, 'text/xml');

      // Get all elements with the tag name 'book'.
      const books = xmlDoc.getElementsByTagName('book');
      const container = document.getElementById('book-container');

      // Loop through each book element found in the XML.
      for (let i = 0; i < books.length; i++) {
        const book = books[i];

        // Extract the text content from child elements.
        const title = book.getElementsByTagName('title')[0].textContent;
        const author = book.getElementsByTagName('author')[0].textContent;
        const price = book.getElementsByTagName('price')[0].textContent;

        // Create a new div element to display the book's information.
        const bookDiv = document.createElement('div');
        bookDiv.className = 'book'; // Apply the CSS class for styling.

        // Use a template literal to set the inner HTML of the new div.
        bookDiv.innerHTML = `
          <h2>${title}</h2>
          <p><strong>Author:</strong> ${author}</p>
          <p><strong>Price:</strong> $${price}</p>
        `;

        // Add the newly created div to the main container on the webpage.
        container.appendChild(bookDiv);
      }
    })
    .catch(err => {
      // Log any errors to the console and display a user-friendly message.
      console.error('Failed to fetch or parse book.xml:', err);
      document.getElementById('book-container').textContent = 'Error loading book data.';
    });
});
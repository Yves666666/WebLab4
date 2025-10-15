// Wait for the HTML document to be fully loaded before running the script.
document.addEventListener('DOMContentLoaded', () => {
  // Use the fetch API to get the userProfiles.json file.
  fetch('userProfiles.json')
    .then(response => {
      // Check if the request was successful.
      if (!response.ok) {
        throw new Error('Network response was not ok: ' + response.statusText);
      }
      // Parse the JSON response body into a JavaScript object.
      return response.json();
    })
    .then(users => {
      const container = document.getElementById('profile-container');

      // Loop through each user object in the array.
      users.forEach(user => {
        // Create a new div element to display the user's profile.
        const profileDiv = document.createElement('div');
        profileDiv.className = 'profile'; // Apply the CSS class for styling.

        // Use a template literal to set the inner HTML with all user details.
        // This includes nested objects like 'address' and 'userPreferences'.
        profileDiv.innerHTML = `
          <h2>${user.firstName} ${user.lastName}</h2>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Date of Birth:</strong> ${user.dateOfBirth}</p>
          <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}, ${user.address.state} ${user.address.zipCode}</p>
          <p><strong>Theme:</strong> ${user.userPreferences.theme}</p>
          <p><strong>Subscribed:</strong> ${user.userPreferences.subscription ? 'Yes' : 'No'}</p>
        `;

        // Add the newly created div to the main container on the webpage.
        container.appendChild(profileDiv);
      });
    })
    .catch(err => {
      // Log any errors to the console and display a user-friendly message.
      console.error('Failed to fetch or parse profiles:', err);
      document.getElementById('profile-container').textContent = 'Error loading user profiles.';
    });
});
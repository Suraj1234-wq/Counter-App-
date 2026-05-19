 // Step 1: Select the main value and buttons
    const value = document.getElementById('value');
    const buttons = document.querySelectorAll('.btn');

    // Step 2: Set initial count
    let count = 0;

    // Step 3: Add event listeners for all buttons
    buttons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const styles = e.currentTarget.classList;

        if (styles.contains('increase')) {
          count++;
        } else if (styles.contains('decrease')) {
          count--;
        } else {
          count = 0;
        }

        // Step 4: Change color based on value
        if (count > 0) {
          value.style.color = 'green';
        } else if (count < 0) {
          value.style.color = 'red';
        } else {
          value.style.color = '#0078D7';
        }

        // Step 5: Update the display
        value.textContent = count;
      });
    });
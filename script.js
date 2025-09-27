document.getElementById('login-form').addEventListener('submit', async function(event) {
    event.preventDefault();

    const username = this.username.value;
    const password = this.password.value;

    try {
        const response = await fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            alert(data.message);
            // Redirect to stock management page on successful login
            // window.location.href = '/stock';
        } else {
            alert(`Error: ${data.message}`);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred. Please try again.');
    }
});
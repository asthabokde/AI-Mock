<script>
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');

    form.addEventListener('submit', (e) => {
      e.preventDefault(); // form submit hone se rokta hai

      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();

      // Basic validation
      if (email === '' || password === '') {
        alert('Please fill in all fields.');
        return;
      }

      // Simple email format check
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!email.match(emailPattern)) {
        alert('Please enter a valid email address.');
        return;
      }

      // Simulate login success
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', email);
      
      // Show success message
      alert('Login successful!');
      
      // Redirect to resume builder
      window.location.href = 'resume.html';
    });
  });
</script>

function getGreeting() {
      const now = new Date();
      const hour = now.getHours();
      let greeting;

      if (hour < 12) {
        greeting = "Good Morning 🌅";
      } else if (hour < 18) {
        greeting = "Good Afternoon ☀️";
      } else {
        greeting = "Good Evening 🌙";
      }

      return greeting;
    }

    document.getElementById("greeting").textContent = getGreeting();
//second func
    const targetWord = "PRAVEEN PERERA"; // word to reveal
    const alphabet = "BCDEFGHIJKLMNOPQRSTUVWXYZ A";
    const container = document.getElementById("word");

    // Create spans for each letter
    [...targetWord].forEach(letter => {
      const span = document.createElement("span");
      span.textContent = "_"; // placeholder
      container.appendChild(span);

      let i = 0;
      const interval = setInterval(() => {
        span.textContent = alphabet[i];
        if (alphabet[i] === letter) {
          clearInterval(interval); // stop when correct letter is reached
        } else {
          i = (i + 1) % alphabet.length;
        }
      }, 100); // speed of cycling
    });

    ///progress fill
   document.addEventListener("DOMContentLoaded", () => {
  const skillsSection = document.querySelector('#skills');

  if (!skillsSection) return;

  // Counter animation function
  const animateCounter = (counter) => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 1500; // Matches the 1.5s CSS bar transition
    const stepTime = 20;   // Update interval in milliseconds
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = `${target}%`;
        clearInterval(timer);
      } else {
        counter.textContent = `${Math.ceil(current)}%`;
      }
    }, stepTime);
  };

  // IntersectionObserver to trigger animations on scroll
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Animate all progress bars inside section
        const progressBars = entry.target.querySelectorAll('.progress-fill');
        progressBars.forEach(bar => {
          bar.style.width = bar.getAttribute('data-width');
        });

        // Animate all percentage counters inside section
        const counters = entry.target.querySelectorAll('.counter');
        counters.forEach(counter => {
          animateCounter(counter);
        });

        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(skillsSection);
});

////message
function sendEmail(event) {
  // Prevent page reload
  event.preventDefault();

  const recipient = "praveensperera2005@gmail.com";
  const userEmail = document.getElementById("userEmail").value;
  const userMessage = document.getElementById("userMessage").value;

  // Format subject and body
  const subject = encodeURIComponent(`New Portfolio Message from ${userEmail}`);
  const body = encodeURIComponent(`Sender Email: ${userEmail}\n\nMessage:\n${userMessage}`);

  // Build the direct Gmail web compose URL
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`;

  // Open Gmail compose window in a new browser tab
  window.open(gmailUrl, '_blank');
}

////// hidden project
function toggleProjectDetails(button) {
  // Find parent project card element
  const card = button.closest('.project-card');
  card.classList.toggle('active');

  // Toggle button text
  const isExpanded = card.classList.contains('active');
  button.innerHTML = isExpanded 
    ? 'Hide Project Details <span class="arrow">&#9660;</span>' 
    : 'Know More About This Project <span class="arrow">&#9660;</span>';
}

  document.addEventListener("DOMContentLoaded", () => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // pour ne l’animer qu’une fois
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.appear').forEach(el => observer.observe(el));
  });


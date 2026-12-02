// attrs: 

    // Start the monogram intro before first paint (skipped for reduced motion).
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('kv-anim', 'kv-intro');
    }
  

import { initScrollReveal } from './animations';

/**
 * Setup function to initialize all scroll reveal animations
 * Call this function from components that need scroll animations
 */
export const setupScrollReveal = (): void => {
  // Make sure DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollRevealHandler);
  } else {
    initScrollRevealHandler();
  }
};

// Handler to initialize scroll reveal
const initScrollRevealHandler = (): void => {
  // General scroll reveal
  initScrollReveal('.scroll-reveal', 'visible', 100);

  // Staggered animation for lists
  const staggeredLists = document.querySelectorAll('.staggered-list');
  staggeredLists.forEach(list => {
    const items = list.querySelectorAll('.staggered-item');
    items.forEach((item, index) => {
      (item as HTMLElement).style.transitionDelay = `${index * 0.1}s`;
    });
  });
};

// Auto-run setup
setupScrollReveal();

// Re-run on route changes (useful for SPA)
export const refreshScrollReveal = (): void => {
  // Short timeout to ensure DOM is updated
  setTimeout(() => {
    initScrollRevealHandler();
  }, 100);
};

export default setupScrollReveal;


/**
 * Utility functions for animations throughout the application
 */

// Checks if an element is in the viewport
export const isInViewport = (element: HTMLElement, offset = 100): boolean => {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) - offset &&
    rect.bottom >= 0
  );
};

// Applies scroll reveal animation to elements with specific class
export const initScrollReveal = (
  selector = '.scroll-reveal',
  visibleClass = 'visible',
  offset = 100
): void => {
  const handleScroll = () => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((el) => {
      if (isInViewport(el as HTMLElement, offset)) {
        el.classList.add(visibleClass);
      }
    });
  };

  // Run once on load
  setTimeout(handleScroll, 100);
  
  // Add scroll listener
  window.addEventListener('scroll', handleScroll, { passive: true });
};

// Creates metaball elements for background effects
export const createMetaballs = (
  count: number,
  container: HTMLElement,
  className = 'metaball'
): void => {
  for (let i = 0; i < count; i++) {
    const ball = document.createElement('div');
    ball.className = className;
    
    // Random size between 50px and 150px
    const size = Math.random() * 100 + 50;
    ball.style.width = `${size}px`;
    ball.style.height = `${size}px`;
    
    // Random position
    ball.style.left = `${Math.random() * 100}%`;
    ball.style.top = `${Math.random() * 100}%`;
    
    // Random animation delay
    ball.style.animationDelay = `${Math.random() * 5}s`;
    
    container.appendChild(ball);
  }
};

// Adds typing animation to an element
export const typeText = (
  element: HTMLElement,
  text: string,
  speed = 50
): Promise<void> => {
  let i = 0;
  return new Promise((resolve) => {
    function type() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        resolve();
      }
    }
    element.innerHTML = '';
    type();
  });
};

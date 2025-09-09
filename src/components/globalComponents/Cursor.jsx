
import { useEffect } from 'react';
import '../../App.css'; 
const Cursor = () => {
  useEffect(() => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    document.body.appendChild(cursor);

    const updateCursor = (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };

    const handleHover = () => {
      const interactive = document.querySelectorAll('a, button, input, [role="button"], [type="submit"]');
      interactive.forEach((el) => {
        el.addEventListener('mouseenter', () => cursor.classList.add('interactive'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('interactive'));
      });
    };

    window.addEventListener('mousemove', updateCursor);
    handleHover();

    return () => {
      window.removeEventListener('mousemove', updateCursor);
      document.body.removeChild(cursor);
    };
  }, []);

  return null;
};

export default Cursor;
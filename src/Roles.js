import React, { useEffect } from 'react';
import Typed from 'typed.js';

const Roles = () => {
  useEffect(() => {
    const options = {
      strings: [ 
        'an AI/ML Engineer.',
        'an Aspiring Product Manager.',
        'a Tech Strategist.',
        'a Creative Writer.'
      ],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
      showCursor: true,
      cursorChar: '|'
    };

    const typed = new Typed('.typed-element', options);

    // Clean up effect on component unmount
    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <div>
    <span>I am </span><span className="typed-element"></span>
  </div>
  );
};

export default Roles;

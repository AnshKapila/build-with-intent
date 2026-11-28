import React from 'react';

export const AmbientHazes: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 select-none" aria-hidden="true">
      {/* Haze · warm top */}
      <div 
        className="absolute top-[30px] left-[7.5%] w-[480px] h-[480px] rounded-full opacity-60 blur-3xl taffy-haze-warm-top" 
      />
      {/* Haze · sky top */}
      <div 
        className="absolute -top-[30px] right-[2.5%] w-[480px] h-[480px] rounded-full opacity-70 blur-3xl taffy-haze-sky-top" 
      />
      {/* Haze · mint */}
      <div 
        className="absolute top-[298px] left-[12.5%] w-[600px] h-[704px] rounded-full opacity-70 blur-3xl taffy-haze-mint" 
      />
      {/* Haze · peach */}
      <div 
        className="absolute top-[440px] left-[50.8%] -translate-x-1/2 w-[650px] h-[640px] rounded-full opacity-70 blur-3xl taffy-haze-peach" 
      />
      {/* Haze · lilac */}
      <div 
        className="absolute top-[258px] right-[10.8%] w-[600px] h-[704px] rounded-full opacity-65 blur-3xl taffy-haze-lilac" 
      />
      {/* Haze · sky */}
      <div 
        className="absolute top-[546px] right-[3.3%] w-[550px] h-[608px] rounded-full opacity-70 blur-3xl taffy-haze-sky" 
      />
    </div>
  );
};

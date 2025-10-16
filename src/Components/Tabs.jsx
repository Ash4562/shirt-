import React from 'react';

const Tabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex border-b text-center justify-center space-x-10">
      <button
        className={`pb-2 ${activeTab === 'men' ? 'border-b-2 border-black font-semibold' : ''}`}
        onClick={() => setActiveTab('men')}
      >
        Men’s Collection
      </button>
      <button
        className={`pb-2 ${activeTab === 'women' ? 'border-b-2 border-black font-semibold' : ''}`}
        onClick={() => setActiveTab('women')}
      >
        Women’s Collection
      </button>
    </div>
  );
};

export default Tabs;

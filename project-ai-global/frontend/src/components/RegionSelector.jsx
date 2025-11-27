import { useState } from 'react';

const regions = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'id', name: 'Indonesia', flag: '🇮🇩' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'th', name: 'ไทย', flag: '🇹🇭' },
  { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
];

export default function RegionSelector() {
  const [selectedRegion, setSelectedRegion] = useState('en');
  const [isOpen, setIsOpen] = useState(false);

  const selectedRegionData = regions.find(region => region.code === selectedRegion);

  const handleSelect = (regionCode) => {
    setSelectedRegion(regionCode);
    setIsOpen(false);
    // In a real app, you would update the language here
    console.log(`Language changed to: ${regionCode}`);
  };

  return (
    <div className="relative">
      <button
        type="button"
        className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        id="options-menu"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="mr-2">{selectedRegionData?.flag}</span>
        {selectedRegionData?.name}
        <svg className="-mr-1 ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>

      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
          <div className="py-1" role="none">
            {regions.map((region) => (
              <button
                key={region.code}
                className={`${
                  selectedRegion === region.code
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-100'
                } group flex items-center px-4 py-2 text-sm w-full text-left`}
                onClick={() => handleSelect(region.code)}
              >
                <span className="mr-3">{region.flag}</span>
                {region.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
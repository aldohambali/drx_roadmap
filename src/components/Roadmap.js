import React, { useRef, useEffect, useState } from 'react';
import roadmapData from '../data/roadmapData';

const Roadmap = () => {
  const [selectedYear, setSelectedYear] = useState('2024');
  const currentYearData = roadmapData.find(item => item.year === selectedYear);
  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
  };

  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 1000);
  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 1000);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [selectedIndex, setSelectedIndex] = useState(null);
  const boxRefs = useRef([]);
  const h2Ref = useRef(null);
  const [lines, setLines] = useState({ horizontal: null, vertical: null });

  useEffect(() => {
    const updateLines = () => {
      if (selectedIndex !== null && boxRefs.current[selectedIndex] && h2Ref.current) {
        const box = boxRefs.current[selectedIndex].getBoundingClientRect();
        const h2 = h2Ref.current.getBoundingClientRect();
        const scrollY = window.scrollY;
        const scrollX = window.scrollX;
        const startX = box.left + scrollX + box.width / 2;
        const startY = box.bottom + scrollY;
        const endX = h2.left + scrollX + h2.width / 2;
        const endY = h2.top + scrollY + h2.height / 2;

        const horizontalStyle = {
          position: 'absolute',
          top: startY,
          left: Math.min(startX, endX),
          width: `${Math.abs(endX - startX)}px`,
          height: '4px',
          backgroundColor: 'black',
          zIndex: 5,
        };

        const verticalStyle = {
          position: 'absolute',
          top: startY,
          left: endX,
          width: '4px',
          height: `${endY - startY}px`,
          backgroundColor: 'black',
          zIndex: 5,
        };

        setLines({ horizontal: horizontalStyle, vertical: verticalStyle });
      }
    };

    updateLines();
    window.addEventListener('resize', updateLines);
    return () => window.removeEventListener('resize', updateLines);
  }, [selectedIndex]);

  return (
    <div className="roadmap-container">
      <div className="div-roadmap">
        <div className="logo-container">
          <div>
            <img src="/drx_roadmap.jpg" className="logo-drx" alt="DRX Roadmap" />
            <div className="year-dropdown-container">
              <select value={selectedYear} onChange={handleYearChange}>
                {roadmapData.map(item => (
                  <option key={item.year} value={item.year}>
                    {item.year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            {isMobileView ? (
              <>
                {currentYearData.quarters.map((_, index) => (
                  <div
                    key={index}
                    ref={(el) => (boxRefs.current[index] = el)}
                    className={`box-sm box${index + 1}-sm ${selectedIndex === index ? 'active' : ''}`}
                    onClick={() => setSelectedIndex(index)}
                  />
                ))}
              </>
            ) : (
              <div>
                <div className="box box1"></div>
                <div className="box box2"></div>
                <div className="box box3"></div>
                <div className="box box4"></div>
              </div>
            )}
          </div>
        </div>

        <div>
          {isMobileView ? (
            <>
              <div>
                {selectedIndex !== null && currentYearData && (
                  <>
                    <div className="content-display">
                      <span ref={h2Ref}></span>
                      <h2>{currentYearData.quarters[selectedIndex].quarter}</h2>
                      <h3>{currentYearData.quarters[selectedIndex].headline}</h3>
                      <p>{currentYearData.quarters[selectedIndex].description}</p>
                    </div>
                    {lines.horizontal && <div style={lines.horizontal}></div>}
                    {lines.vertical && <div style={lines.vertical}></div>}
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="quarters-container">
                {currentYearData && currentYearData.quarters.map((item, index) => (
                  <div key={index} className={`quarter-section div-quarter q${index}`}>
                    <div className="inline-container">
                      {index < 2 ? (
                        <>
                          <div>
                            <h2>{item.quarter}</h2>
                            <h3>{item.headline}</h3>
                            <p>{item.description}</p>
                          </div>
                          <div>
                            <img src={`/d_line_q${index + 1}.jpg`} />
                          </div>
                        </>
                      ) : (
                        <>
                          <div>
                            <img src={`/d_line_q${index + 1}.jpg`} />
                          </div>
                          <div>
                            <h2>{item.quarter}</h2>
                            <h3>{item.headline}</h3>
                            <p>{item.description}</p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
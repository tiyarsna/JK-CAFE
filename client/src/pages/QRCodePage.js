import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import './QRCodePage.css';

const QRCodePage = () => {
  const [menuUrl, setMenuUrl] = useState('');

  useEffect(() => {
    // Generate the URL for the menu page based on the current domain
    setMenuUrl(`${window.location.origin}/menu`);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="qr-page container">
      <div className="qr-card">
        <h1>Scan for Menu</h1>
        <p>Point your camera at the QR code below to view our full digital menu.</p>
        
        <div className="qr-code-wrapper">
          {menuUrl && (
            <QRCodeSVG 
              value={menuUrl} 
              size={300} 
              level={"H"}
              includeMargin={true}
              fgColor={"#1a0a00"}
              bgColor={"#ffffff"}
            />
          )}
        </div>

        <div className="qr-actions">
          <button className="print-btn" onClick={handlePrint}>Print QR Code</button>
        </div>
      </div>
    </div>
  );
};

export default QRCodePage;

import { useState } from 'react';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
    const [isHovered, setIsHovered] = useState(false);
    
    const handleClick = () => {
        const whatsappUrl = 'https://api.whatsapp.com/send?phone=6282142750430&text=Hallo%20kak%20%3F%3F%3F%3F%3F';
        window.open(whatsappUrl, '_blank');
    };

    return (
        <div 
            className={`whatsapp-button ${isHovered ? 'hovered' : ''}`}
            onClick={handleClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="whatsapp-icon">
                <i className="fab fa-whatsapp"></i>
            </div>
            <div className="whatsapp-text">
                Chat dengan kami
            </div>
        </div>
    );
};

export default WhatsAppButton;

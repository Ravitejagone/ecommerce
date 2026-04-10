import React from 'react';
import { FaFacebook, FaTwitter, FaYoutube, FaBriefcase, FaStar, FaQuestionCircle, FaGift } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer style={{ background: '#172337', color: 'white', padding: '40px 0 20px 0', marginTop: '40px', fontSize: '12px' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '10px', padding: '0 16px', borderBottom: '1px solid #454d5e', paddingBottom: '40px' }}>
                <div>
                    <h4 style={{ color: '#878787', marginBottom: '12px', fontWeight: '400', textTransform: 'uppercase' }}>About</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '8px' }}>Contact Us</li>
                        <li style={{ marginBottom: '8px' }}>About Us</li>
                        <li style={{ marginBottom: '8px' }}>Careers</li>
                        <li style={{ marginBottom: '8px' }}>AuraMart Stories</li>
                        <li style={{ marginBottom: '8px' }}>Press</li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ color: '#878787', marginBottom: '12px', fontWeight: '400', textTransform: 'uppercase' }}>Help</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '8px' }}>Payments</li>
                        <li style={{ marginBottom: '8px' }}>Shipping</li>
                        <li style={{ marginBottom: '8px' }}>Cancellation & Returns</li>
                        <li style={{ marginBottom: '8px' }}>FAQ</li>
                        <li style={{ marginBottom: '8px' }}>Report Infringement</li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ color: '#878787', marginBottom: '12px', fontWeight: '400', textTransform: 'uppercase' }}>Consumer Policy</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '8px' }}>Cancellation & Returns</li>
                        <li style={{ marginBottom: '8px' }}>Terms Of Use</li>
                        <li style={{ marginBottom: '8px' }}>Security</li>
                        <li style={{ marginBottom: '8px' }}>Privacy</li>
                        <li style={{ marginBottom: '8px' }}>Sitemap</li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ color: '#878787', marginBottom: '12px', fontWeight: '400', textTransform: 'uppercase' }}>Social</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '8px' }}>Facebook</li>
                        <li style={{ marginBottom: '8px' }}>Twitter</li>
                        <li style={{ marginBottom: '8px' }}>YouTube</li>
                    </ul>
                </div>
                <div style={{ borderLeft: '1px solid #454d5e', paddingLeft: '20px' }}>
                    <h4 style={{ color: '#878787', marginBottom: '12px', fontWeight: '400', textTransform: 'uppercase' }}>Mail Us:</h4>
                    <p style={{ color: 'white', lineHeight: '1.4' }}>
                        AuraMart Internet Private Limited,<br />
                        Buildings Alyssa, Begonia &<br />
                        Clove Embassy Tech Village,<br />
                        Outer Ring Road, Devarabeesanahalli Village,<br />
                        Bengaluru, 560103, Karnataka, India
                    </p>
                </div>
                <div>
                    <h4 style={{ color: '#878787', marginBottom: '12px', fontWeight: '400', textTransform: 'uppercase' }}>Registered Office Address:</h4>
                    <p style={{ color: 'white', lineHeight: '1.4' }}>
                        AuraMart Internet Private Limited,<br />
                        Buildings Alyssa, Begonia &<br />
                        Clove Embassy Tech Village,<br />
                        Outer Ring Road, Devarabeesanahalli Village,<br />
                        Bengaluru, 560103, Karnataka, India<br />
                        CIN : U51109XXXX2012PTC066107<br />
                        Telephone: 044-XXXXXXX
                    </p>
                </div>
            </div>

            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 16px 0 16px' }}>
                <div style={{ display: 'flex', gap: '40px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                        <FaBriefcase style={{ color: '#ffe500' }} />
                        <span>Become a Seller</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                        <FaStar style={{ color: '#ffe500' }} />
                        <span>Advertise</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                        <FaGift style={{ color: '#ffe500' }} />
                        <span>Gift Cards</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                        <FaQuestionCircle style={{ color: '#ffe500' }} />
                        <span>Help Center</span>
                    </div>
                </div>
                <div>
                    <span>© 2007-2026 AuraMart.com</span>
                </div>
                <div>
                    <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/payment-method_69e7ec.svg" alt="Payments" />
                </div>
            </div>
        </footer>
    );
};

export default Footer;

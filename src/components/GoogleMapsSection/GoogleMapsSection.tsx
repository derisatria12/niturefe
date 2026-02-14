import './GoogleMapsSection.css';

const GoogleMapsSection = () => {
    return (
        <section className="google-maps-section py-5 bg-light">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 mb-4 mb-lg-0">
                        <h2 className="section-title mb-3">Kunjungi Showroom Kami</h2>
                        <p className="text-muted mb-4">
                            Datang langsung ke showroom kami untuk melihat koleksi furniture berkualitas tinggi. Tim kami siap membantu Anda menemukan furniture yang sempurna untuk hunian Anda.
                        </p>
                        
                        <div className="contact-info">
                            <div className="info-item mb-3">
                                <i className="fas fa-map-marker-alt me-2 text-primary"></i>
                                <strong>Alamat:</strong>
                                <p className="mb-0 ms-4">Semat, Kec. Tahunan, Kabupaten Jepara, Jawa Tengah 59424</p>
                            </div>
                            
                            <div className="info-item mb-3">
                                <i className="fas fa-phone me-2 text-primary"></i>
                                <strong>Telepon:</strong>
                                <p className="mb-0 ms-4">+6282142750430</p>
                            </div>
                            
                            <div className="info-item mb-3">
                                <i className="fas fa-envelope me-2 text-primary"></i>
                                <strong>Email:</strong>
                                <p className="mb-0 ms-4">bagusbudiarsa24@gmail.com</p>
                            </div>
                            
                            <div className="info-item">
                                <i className="fas fa-clock me-2 text-primary"></i>
                                <strong>Jam Operasional:</strong>
                                <p className="mb-0 ms-4">Senin - Sabtu: 08:00 - 17:00 WIB</p>
                                <p className="mb-0 ms-4">Minggu: Tutup</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-lg-6">
                        <div className="map-container">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.361!2d110.6492687!3d-6.6382221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e711f26ebbb5059%3A0x96c639d9ca06fd10!2sSedani%20meubel!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid"
                                width="100%"
                                height="400"
                                style={{ border: 0, borderRadius: '8px' }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Lokasi Furniture Sedani Jepara"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GoogleMapsSection;

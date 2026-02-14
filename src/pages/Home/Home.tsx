import ProductHighlightSection from '../../components/ProductHighlightSection/ProductHighlightSection';
import WhyChooseUsSection from '../../components/WhyChooseUsSection/WhyChooseUsSection';
import HeroSection from '../../components/HeroSection/HeroSection';
import GoogleMapsSection from '../../components/GoogleMapsSection/GoogleMapsSection';

const Home = () => {
    return (
        <>
            <HeroSection
                title='Produk Furniture Terbaik untuk Hunian Anda'
                subtitle='Ubah ruang Anda dengan keanggunan abadi dan estetika modern. Kami menciptakan interior yang memadukan fungsionalitas dengan keanggunan, disesuaikan dengan gaya unik Anda.'
            />

            <ProductHighlightSection />

            <WhyChooseUsSection />
            
            <GoogleMapsSection />
        </>
    );
};

export default Home;

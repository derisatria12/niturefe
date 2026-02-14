import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/auth';
import { getAuthClient, getCartClient } from '../../api/grpc/client';
import Swal from 'sweetalert2';
import useGrpcApi from '../../hooks/useGrpcApi';
import { useEffect, useState } from 'react';

function Navbar() {
    const logoutApi = useGrpcApi();
    const cartApi = useGrpcApi();
    const navigate = useNavigate();
    const isLoggedIn = useAuthStore(state => state.isLoggedIn);
    const logout = useAuthStore(state => state.logout);
    const { pathname } = useLocation();
    const [cartCount, setCartCount] = useState<number>(0);

    const cartUrl = isLoggedIn
        ? '/cart'
        : '/login';

    const profileUrl = isLoggedIn
        ? '/profile/change-password'
        : '/login';

    // Fetch cart count
    useEffect(() => {
        const fetchCartCount = async () => {
            if (isLoggedIn) {
                try {
                    const res = await cartApi.callApi(getCartClient().listCart({}));
                    const totalItems = res.response.items.reduce((sum, item) => 
                        sum + Number(item.quantity), 0
                    );
                    setCartCount(totalItems);
                } catch (error) {
                    console.error('Failed to fetch cart count:', error);
                    setCartCount(0);
                }
            } else {
                setCartCount(0);
            }
        };

        fetchCartCount();

        // Refresh cart count saat path berubah (user add to cart dari shop page)
        const interval = setInterval(fetchCartCount, 5000); // Poll every 5 seconds

        return () => clearInterval(interval);
    }, [isLoggedIn, pathname]);

    const logoutHandler = async() => {
        const result = await Swal.fire({
            title: 'Yakin ingin logout?',
            showCancelButton : true,
            cancelButtonText : 'Tidak',
            confirmButtonText : 'Ya',
        })
        if (result.isConfirmed){
            await logoutApi.callApi( getAuthClient().logout({}));

            logout();
            localStorage.removeItem('access_token');
            navigate('/'); 
        }
    }

    return (
        <nav className="custom-navbar navbar navbar navbar-expand-md navbar-dark bg-dark" aria-label="Furni navigation bar">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    Furniture Sedani Jepara<span>.</span>
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarsFurni"
                    aria-controls="navbarsFurni"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarsFurni">
                    <ul className="custom-navbar-nav navbar-nav ms-auto mb-2 mb-md-0">
                        <li className={`nav-item ${pathname === '/' ? 'active' : ''}`}>
                            <Link className="nav-link" to="/">Home</Link>
                        </li>
                        <li className={`nav-item ${pathname === '/shop' ? 'active' : ''}`}>
                            <Link className="nav-link" to="/shop">Belanja</Link>
                        </li>
                        <li className={`nav-item ${pathname === '/services' ? 'active' : ''}`}>
                            <Link className="nav-link" to="/services">Layanan</Link>
                        </li>
                    </ul>

                    <ul className="custom-navbar-cta navbar-nav mb-2 mb-md-0 ms-5">
                        <li className="margin-right">
                            <Link className="nav-link position-relative" to={cartUrl}>
                                <img src="/images/cart.svg" alt="Cart" />
                                {cartCount > 0 && (
                                    <span 
                                        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                                        style={{ fontSize: '0.65rem', padding: '0.25em 0.5em' }}
                                    >
                                        {cartCount > 99 ? '99+' : cartCount}
                                        <span className="visually-hidden">items in cart</span>
                                    </span>
                                )}
                            </Link>
                        </li>
                        <li className="margin-right"><Link className="nav-link" to={profileUrl}><img src="/images/user.svg" alt="User" /></Link></li>
                        {isLoggedIn &&
                            <li onClick= {logoutHandler}>
                                <button className="nav-link border-0 bg-transparent">
                                    <img src="/images/sign-out.svg" alt="Logout" />
                                </button>
                            </li>
                        }
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar

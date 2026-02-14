import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useGrpcApi from '../../hooks/useGrpcApi';
import { getAuthClient } from '../../api/grpc/client';
import Swal from 'sweetalert2';
import PlainHeroSection from '../../components/PlainHeroSection/PlainHeroSection';

function ForgotPassword() {
    const [email, setEmail] = useState('');
    const navigate = useNavigate();
    const requestOtpApi = useGrpcApi();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Email harus diisi',
            });
            return;
        }

        try {
            const res = await requestOtpApi.callApi(
                getAuthClient().requestPasswordReset({
                    email: email,
                })
            );

            // Success jika tidak ada error
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: res.response.base?.message || 'Kode OTP telah dikirim ke email Anda. Silakan cek inbox atau folder spam.',
                confirmButtonText: 'OK',
            }).then(() => {
                navigate('/reset-password', { state: { email } });
            });
        } catch (error: any) {
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: error.message || 'Terjadi kesalahan saat mengirim OTP',
            });
        }
    };

    return (
        <>
            <PlainHeroSection title="Lupa Password" />
            <div className="untree_co-section">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-6">
                            <div className="card" style={{ border: '1px solid #ddd', borderRadius: '10px', padding: '30px' }}>
                                <h3 className="mb-4 text-center">Reset Password</h3>
                                <p className="text-muted text-center mb-4">
                                    Masukkan email Anda dan kami akan mengirimkan kode OTP untuk mereset password.
                                </p>

                                <form onSubmit={handleSubmit}>
                                    <div className="form-group mb-4">
                                        <label htmlFor="email" className="font-weight-bold">
                                            Email <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            className="form-control"
                                            placeholder="contoh@email.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            disabled={requestOtpApi.isLoading}
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <button
                                            type="submit"
                                            className="btn btn-black btn-lg py-3 btn-block"
                                            disabled={requestOtpApi.isLoading}
                                        >
                                            {requestOtpApi.isLoading ? 'Mengirim...' : 'Kirim Kode OTP'}
                                        </button>
                                    </div>

                                    <div className="text-center">
                                        <button
                                            type="button"
                                            className="btn btn-link"
                                            onClick={() => navigate('/login')}
                                        >
                                            Kembali ke Login
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ForgotPassword;

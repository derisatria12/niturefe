import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useGrpcApi from '../../hooks/useGrpcApi';
import { getAuthClient } from '../../api/grpc/client';
import Swal from 'sweetalert2';
import PlainHeroSection from '../../components/PlainHeroSection/PlainHeroSection';

function ResetPassword() {
    const location = useLocation();
    const navigate = useNavigate();
    const resetPasswordApi = useGrpcApi();

    const [formData, setFormData] = useState({
        email: location.state?.email || '',
        otpCode: '',
        newPassword: '',
        confirmPassword: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validasi
        if (!formData.email || !formData.otpCode || !formData.newPassword || !formData.confirmPassword) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Semua field harus diisi',
            });
            return;
        }

        if (formData.otpCode.length !== 6) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Kode OTP harus 6 digit',
            });
            return;
        }

        if (formData.newPassword !== formData.confirmPassword) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Password dan konfirmasi password tidak cocok',
            });
            return;
        }

        if (formData.newPassword.length < 6) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Password minimal 6 karakter',
            });
            return;
        }

        try {
            const res = await resetPasswordApi.callApi(
                getAuthClient().verifyOTPAndResetPassword({
                    email: formData.email,
                    otpCode: formData.otpCode,
                    newPassword: formData.newPassword,
                    newPasswordConfirmation: formData.confirmPassword,
                })
            );

            // Success jika tidak ada error
            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                text: res.response.base?.message || 'Password berhasil direset. Silakan login dengan password baru Anda.',
                confirmButtonText: 'OK',
            }).then(() => {
                navigate('/login');
            });
        } catch (error: any) {
            Swal.fire({
                icon: 'error',
                title: 'Gagal',
                text: error.message || 'Kode OTP tidak valid atau sudah kadaluarsa',
            });
        }
    };

    return (
        <>
            <PlainHeroSection title="Reset Password" />
            <div className="untree_co-section">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-6">
                            <div className="card" style={{ border: '1px solid #ddd', borderRadius: '10px', padding: '30px' }}>
                                <h3 className="mb-4 text-center">Verifikasi OTP</h3>
                                <p className="text-muted text-center mb-4">
                                    Masukkan kode OTP 6 digit yang telah dikirim ke email <strong>{formData.email}</strong>
                                </p>

                                <form onSubmit={handleSubmit}>
                                    <div className="form-group mb-3">
                                        <label htmlFor="email" className="font-weight-bold">
                                            Email <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            className="form-control"
                                            value={formData.email}
                                            onChange={handleChange}
                                            disabled={resetPasswordApi.isLoading}
                                            required
                                        />
                                    </div>

                                    <div className="form-group mb-3">
                                        <label htmlFor="otpCode" className="font-weight-bold">
                                            Kode OTP (6 digit) <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            id="otpCode"
                                            name="otpCode"
                                            className="form-control"
                                            placeholder="123456"
                                            value={formData.otpCode}
                                            onChange={handleChange}
                                            disabled={resetPasswordApi.isLoading}
                                            maxLength={6}
                                            pattern="[0-9]{6}"
                                            required
                                            style={{ fontSize: '24px', textAlign: 'center', letterSpacing: '10px' }}
                                        />
                                        <small className="text-muted">Kode OTP berlaku 10 menit</small>
                                    </div>

                                    <div className="form-group mb-3">
                                        <label htmlFor="newPassword" className="font-weight-bold">
                                            Password Baru <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="password"
                                            id="newPassword"
                                            name="newPassword"
                                            className="form-control"
                                            placeholder="Minimal 6 karakter"
                                            value={formData.newPassword}
                                            onChange={handleChange}
                                            disabled={resetPasswordApi.isLoading}
                                            required
                                        />
                                    </div>

                                    <div className="form-group mb-4">
                                        <label htmlFor="confirmPassword" className="font-weight-bold">
                                            Konfirmasi Password Baru <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="password"
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            className="form-control"
                                            placeholder="Ketik ulang password baru"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            disabled={resetPasswordApi.isLoading}
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <button
                                            type="submit"
                                            className="btn btn-black btn-lg py-3 btn-block"
                                            disabled={resetPasswordApi.isLoading}
                                        >
                                            {resetPasswordApi.isLoading ? 'Memproses...' : 'Reset Password'}
                                        </button>
                                    </div>

                                    <div className="text-center">
                                        <button
                                            type="button"
                                            className="btn btn-link"
                                            onClick={() => navigate('/forgot-password')}
                                        >
                                            Kirim Ulang Kode OTP
                                        </button>
                                        <span className="mx-2">|</span>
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

export default ResetPassword;

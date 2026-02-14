import { useLocation, useNavigate } from 'react-router-dom';
import PlainHeroSection from '../../components/PlainHeroSection/PlainHeroSection'
import { CartCheckoutState } from '../../types/cart';
import { formatToIDR } from '../../utils/number';
import { useForm } from 'react-hook-form';
import FormInput from '../../components/FormInput/FormInput';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAuthStore } from '../../store/auth';
import useGrpcApi from '../../hooks/useGrpcApi';
import { getCartClient, getOrderClient } from '../../api/grpc/client';
import { useEffect, useState } from 'react';
import ShippingSelector from '../../components/ShippingSelector';
import { calculateTotalWeight, calculateSubtotal, calculateGrandTotal } from '../../utils/cart';
import { getRajaOngkirCityId } from '../../utils/rajaongkir-city-mapping';
import { wilayahApi, Province, Regency, District } from '../../api/wilayah';

const checkoutSchema = yup.object().shape({
    fullName : yup.string().required('Nama lengkap wajib diisi'),
    address : yup.string().required('Alamat wajib diisi'),
    phoneNumber : yup.string().required('Nomor telepon wajib diisi'),
    province : yup.string().required('Provinsi wajib diisi'),
    regency : yup.string().required('Kabupaten/Kota wajib diisi'),
    district : yup.string().required('Kecamatan wajib diisi'),
})

interface CheckoutFormValues{
    fullName : string;
    address : string;
    phoneNumber : string;
    province : string;
    regency : string;
    district : string;
    notes? : string;
}

function Checkout() {
    const navigate = useNavigate();
    const submitApi = useGrpcApi();
    const deleteCartApi = useGrpcApi();
    const authFullName = useAuthStore(state => state.jwtPayload?.full_name ?? "");
    
    const form = useForm<CheckoutFormValues>({
        resolver: yupResolver(checkoutSchema),
        defaultValues: {
            fullName: authFullName,
        }
    });
    
    const location = useLocation();
    const checkoutState = location.state as CartCheckoutState | null;
    const products = checkoutState?.products ?? [];
    const totalPrice = checkoutState?.total ?? 0;
    const cartIds = checkoutState?.cartIds ?? [];
    const submitLoading = submitApi.isLoading || deleteCartApi.isLoading;
    
    // Wilayah state
    const [provinces, setProvinces] = useState<Province[]>([]);
    const [regencies, setRegencies] = useState<Regency[]>([]);
    const [districts, setDistricts] = useState<District[]>([]);
    const [loadingProvinces, setLoadingProvinces] = useState(false);
    const [loadingRegencies, setLoadingRegencies] = useState(false);
    const [loadingDistricts, setLoadingDistricts] = useState(false);
    
    // Shipping state
    const [selectedShipping, setSelectedShipping] = useState<{
        courier: string;
        service: string;
        cost: number;
        etd: string;
    } | null>(null);
    
    const [rajaOngkirCityId, setRajaOngkirCityId] = useState<number | null>(null);
    
    // Calculate totals
    const subtotal = calculateSubtotal(products);
    const totalWeight = calculateTotalWeight(products);
    const grandTotal = calculateGrandTotal(subtotal, selectedShipping?.cost ?? 0);
    
    // Watch form fields
    const provinceValue = form.watch('province');
    const regencyValue = form.watch('regency');
    const districtValue = form.watch('district');
    
    // Load provinces on mount
    useEffect(() => {
        const loadProvinces = async () => {
            setLoadingProvinces(true);
            try {
                const data = await wilayahApi.getProvinces();
                setProvinces(data);
            } catch (error) {
                console.error('Failed to load provinces:', error);
            } finally {
                setLoadingProvinces(false);
            }
        };
        loadProvinces();
    }, []);
    
    // Load regencies when province changes
    useEffect(() => {
        if (provinceValue) {
            setLoadingRegencies(true);
            wilayahApi.getRegenciesByProvince(provinceValue)
                .then(data => {
                    setRegencies(data);
                    // Reset regency and district
                    form.setValue('regency', '');
                    form.setValue('district', '');
                    setDistricts([]);
                    setSelectedShipping(null);
                })
                .catch(error => console.error('Failed to load regencies:', error))
                .finally(() => setLoadingRegencies(false));
        } else {
            setRegencies([]);
            setDistricts([]);
        }
    }, [provinceValue]);
    
    // Load districts when regency changes
    useEffect(() => {
        if (regencyValue) {
            setLoadingDistricts(true);
            wilayahApi.getDistrictsByRegency(regencyValue)
                .then(data => {
                    setDistricts(data);
                    // Reset district
                    form.setValue('district', '');
                    setSelectedShipping(null);
                })
                .catch(error => console.error('Failed to load districts:', error))
                .finally(() => setLoadingDistricts(false));
        } else {
            setDistricts([]);
        }
    }, [regencyValue]);
    
    // Convert regency ID to RajaOngkir city ID when regency changes
    useEffect(() => {
        if (regencyValue) {
            const cityId = getRajaOngkirCityId(regencyValue);
            setRajaOngkirCityId(cityId);
            // Reset shipping selection when location changes
            setSelectedShipping(null);
            
            if (!cityId) {
                console.warn('RajaOngkir city ID not found for regency:', regencyValue);
            }
        }
    }, [regencyValue]);

    useEffect(() => {
        if (!checkoutState){
            navigate("/cart", { state : null });
        }
    }, [checkoutState])

    const submitHandler = () => {
        form.handleSubmit(async (values: CheckoutFormValues) => {
            if (!selectedShipping) {
                alert('Silakan pilih metode pengiriman');
                return;
            }
            
            // Get selected location names for display
            const selectedProvince = provinces.find(p => p.id === values.province);
            const selectedRegency = regencies.find(r => r.id === values.regency);
            const selectedDistrict = districts.find(d => d.id === values.district);
            
            const fullAddress = `${values.address}, Kec. ${selectedDistrict?.name}, ${selectedRegency?.name}, ${selectedProvince?.name}`;
            
            const res  = await submitApi.callApi(getOrderClient().createOrder({
                address: fullAddress,
                fullName: values.fullName,
                notes: values.notes ?? "",
                phoneNumber: values.phoneNumber,
                products: products.map(product => ({
                    id: product.id,
                    quantity: BigInt(product.quantity),
                })),
                shippingCost: selectedShipping.cost,
                shippingCourier: selectedShipping.courier,
                shippingService: selectedShipping.service,
                shippingEtd: selectedShipping.etd,
            }));

            await Promise.all(cartIds.map(id => deleteCartApi.callApi(getCartClient().deleteCart({ cartId: id }))));
            navigate(`/checkout/${res.response.id}/success`, { state: null });
        })();
    }


    return (
        <>
            <PlainHeroSection title='Checkout' />
            <div className="untree_co-section">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 mb-5 mb-md-0">
                            <h2 className="h3 mb-3 text-black">Detail Penagihan</h2>
                            <div className="p-3 p-lg-5 border bg-white">
                                <div className="form-group row">
                                    <div className="col-md-12">
                                        <FormInput
                                            errors={form.formState.errors}
                                            name = 'fullName'
                                            register={form.register}
                                            type = 'text'
                                            labelRequired
                                            label = 'Nama Lengkap'
                                            placeholder = 'Nama Lengkap'
                                            disabled = {submitLoading}
                                        />
                                    </div>
                                </div>

                                <div className="form-group row">
                                    <div className="col-md-12">
                                        <FormInput
                                            errors={form.formState.errors}
                                            name = 'address'
                                            register={form.register}
                                            type = 'text'
                                            labelRequired
                                            label = 'Alamat'
                                            placeholder = 'Alamat Detail (Jalan, No. Rumah, RT/RW)'
                                            disabled = {submitLoading}
                                        />
                                    </div>
                                </div>

                                {/* Provinsi */}
                                <div className="form-group row">
                                    <div className="col-md-12">
                                        <label className="text-black">Provinsi <span className="text-danger">*</span></label>
                                        <select
                                            className={`form-control ${form.formState.errors.province ? 'is-invalid' : ''}`}
                                            {...form.register('province')}
                                            disabled={submitLoading || loadingProvinces}
                                        >
                                            <option value="">
                                                {loadingProvinces ? 'Memuat provinsi...' : 'Pilih Provinsi'}
                                            </option>
                                            {provinces.map(province => (
                                                <option key={province.id} value={province.id}>
                                                    {province.name}
                                                </option>
                                            ))}
                                        </select>
                                        {form.formState.errors.province && (
                                            <div className="invalid-feedback d-block">
                                                {form.formState.errors.province.message}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Kabupaten/Kota */}
                                <div className="form-group row">
                                    <div className="col-md-12">
                                        <label className="text-black">Kabupaten/Kota <span className="text-danger">*</span></label>
                                        <select
                                            className={`form-control ${form.formState.errors.regency ? 'is-invalid' : ''}`}
                                            {...form.register('regency')}
                                            disabled={submitLoading || !provinceValue || loadingRegencies}
                                        >
                                            <option value="">
                                                {loadingRegencies ? 'Memuat kabupaten/kota...' : 
                                                 !provinceValue ? 'Pilih provinsi terlebih dahulu' : 
                                                 'Pilih Kabupaten/Kota'}
                                            </option>
                                            {regencies.map(regency => (
                                                <option key={regency.id} value={regency.id}>
                                                    {regency.name}
                                                </option>
                                            ))}
                                        </select>
                                        {form.formState.errors.regency && (
                                            <div className="invalid-feedback d-block">
                                                {form.formState.errors.regency.message}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Kecamatan */}
                                <div className="form-group row">
                                    <div className="col-md-12">
                                        <label className="text-black">Kecamatan <span className="text-danger">*</span></label>
                                        <select
                                            className={`form-control ${form.formState.errors.district ? 'is-invalid' : ''}`}
                                            {...form.register('district')}
                                            disabled={submitLoading || !regencyValue || loadingDistricts}
                                        >
                                            <option value="">
                                                {loadingDistricts ? 'Memuat kecamatan...' : 
                                                 !regencyValue ? 'Pilih kabupaten/kota terlebih dahulu' : 
                                                 'Pilih Kecamatan'}
                                            </option>
                                            {districts.map(district => (
                                                <option key={district.id} value={district.id}>
                                                    {district.name}
                                                </option>
                                            ))}
                                        </select>
                                        {form.formState.errors.district && (
                                            <div className="invalid-feedback d-block">
                                                {form.formState.errors.district.message}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="form-group row">
                                    <div className="col-md-12">
                                        <FormInput
                                            errors={form.formState.errors}
                                            name = 'phoneNumber'
                                            register={form.register}
                                            type = 'text'
                                            labelRequired
                                            label = 'Nomor Telepon'
                                            placeholder = 'Nomor Telepon'
                                            disabled = {submitLoading}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <FormInput
                                        errors={form.formState.errors}
                                        name = 'notes'
                                        register={form.register}
                                        type = 'textarea'
                                        label = 'Catatan Pesanan'
                                        placeholder = 'Tulis catatan Anda di sini...'
                                        disabled = {submitLoading}
                                    />
                                </div>

                                {rajaOngkirCityId && totalWeight > 0 && (
                                    <div className="form-group">
                                        <h3 className="h5 mb-3 text-black">Pilih Pengiriman</h3>
                                        <ShippingSelector
                                            destination={rajaOngkirCityId ?? 0}
                                            weight={totalWeight}
                                            onSelect={setSelectedShipping}
                                            disabled={submitLoading}
                                        />
                                    </div>
                                )}

                                {rajaOngkirCityId && totalWeight === 0 && (
                                    <div className="alert alert-warning">
                                        <strong>Perhatian:</strong> Produk di keranjang belum memiliki data berat. Silakan hubungi admin untuk update berat produk.
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="row mb-5">
                                <div className="col-md-12">
                                    <h2 className="h3 mb-3 text-black">Pesanan Anda</h2>
                                    <div className="p-3 p-lg-5 border bg-white">
                                        <table className="table site-block-order-table mb-5">
                                            <thead>
                                                <th>Produk</th>
                                                <th>Total</th>
                                            </thead>
                                            <tbody>
                                                {products.map(product => (
                                                    <tr key={product.id}>
                                                        <td>{product.name} <strong className="mx-2">x</strong> {product.quantity}</td>
                                                        <td>{formatToIDR(product.price)}</td>
                                                    </tr>
                                                ))}
                                                <tr>
                                                    <td className="text-black font-weight-bold"><strong>Subtotal</strong></td>
                                                    <td className="text-black">{formatToIDR(subtotal)}</td>
                                                </tr>
                                                {selectedShipping && (
                                                    <tr>
                                                        <td className="text-black">
                                                            <strong>Ongkir</strong>
                                                            <div className="small text-muted">
                                                                {selectedShipping.courier.toUpperCase()} - {selectedShipping.service}
                                                            </div>
                                                        </td>
                                                        <td className="text-black">{formatToIDR(selectedShipping.cost)}</td>
                                                    </tr>
                                                )}
                                                <tr>
                                                    <td className="text-black font-weight-bold"><strong>Total Pesanan</strong></td>
                                                    <td className="text-black font-weight-bold"><strong>{formatToIDR(grandTotal)}</strong></td>
                                                </tr>
                                            </tbody>
                                        </table>

                                        <div className="form-group">
                                            <button className="btn btn-black btn-lg py-3 btn-block"
                                                onClick={submitHandler}
                                                disabled={submitLoading || !selectedShipping}
                                            >
                                                Buat Pesanan
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Checkout;

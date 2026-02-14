import React, { useEffect, useState } from 'react';
import { getShippingClient } from '../api/grpc/client';
import { formatToIDR } from '../utils/number';
import { formatWeight } from '../utils/cart';

interface ShippingOption {
  courier: string;
  service: string;
  cost: number;
  etd: string;
}

interface ShippingSelectorProps {
  destination: number | string;
  weight: number;
  onSelect: (option: ShippingOption | null) => void;
  disabled?: boolean;
}

const ShippingSelector: React.FC<ShippingSelectorProps> = ({
  destination,
  weight,
  onSelect,
  disabled = false,
}) => {
  const [options, setOptions] = useState<ShippingOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const fetchShipping = async () => {
      if (!destination || destination === 0 || weight <= 0) return;

      setLoading(true);
      setError(null);
      try {
        const client = getShippingClient();
        const response = await client.getShippingCost({
          origin: '88', // Jepara city ID
          destination: String(destination),
          weight,
          couriers: ['jne', 'tiki', 'pos'],
        });

        if (response.response.base && !response.response.base.isError) {
          const opts = response.response.options.map((opt) => ({
            courier: opt.courierCode,
            service: opt.service,
            cost: opt.cost,
            etd: opt.etd,
          }));
          setOptions(opts);
        } else {
          setError(response.response.base?.message || 'Gagal memuat opsi pengiriman');
        }
      } catch (err: any) {
        setError(err.message || 'Terjadi kesalahan saat memuat pengiriman');
      } finally {
        setLoading(false);
      }
    };

    fetchShipping();
  }, [destination, weight]);

  const handleSelect = (option: ShippingOption) => {
    const key = `${option.courier}-${option.service}`;
    setSelected(key);
    onSelect(option);
  };

  if (loading) {
    return (
      <div className="text-center py-3">
        <div className="spinner-border spinner-border-sm" role="status">
          <span className="sr-only">Loading...</span>
        </div>
        <p className="mb-0 mt-2 text-muted">Memuat opsi pengiriman...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  if (options.length === 0) {
    return (
      <div className="alert alert-info" role="alert">
        Tidak ada opsi pengiriman tersedia. Berat total: {formatWeight(weight)}
      </div>
    );
  }

  return (
    <div className="shipping-options">
      <p className="text-muted mb-3">
        Berat total: <strong>{formatWeight(weight)}</strong>
      </p>
      {options.map((option) => {
        const key = `${option.courier}-${option.service}`;
        const isSelected = selected === key;

        return (
          <div
            key={key}
            className={`border rounded p-3 mb-2 ${
              isSelected ? 'border-primary bg-light' : ''
            } ${disabled ? 'opacity-50' : 'cursor-pointer'}`}
            style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
            onClick={() => !disabled && handleSelect(option)}
          >
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="shipping"
                id={key}
                checked={isSelected}
                onChange={() => handleSelect(option)}
                disabled={disabled}
              />
              <label className="form-check-label w-100" htmlFor={key}>
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <strong className="text-uppercase">{option.courier}</strong> - {option.service}
                    <div className="text-muted small">Estimasi: {option.etd} hari</div>
                  </div>
                  <div className="text-right">
                    <strong>{formatToIDR(option.cost)}</strong>
                  </div>
                </div>
              </label>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ShippingSelector;

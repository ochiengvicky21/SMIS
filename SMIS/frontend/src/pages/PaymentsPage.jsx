import { useEffect, useMemo, useState } from 'react';
import { apiFetch } from '../api/apiClient.js';

const PaymentsPage = () => {
  const [payments, setPayments] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadPayments = async () => {
      try {
        const data = await apiFetch('/api/payments');
        setPayments(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadPayments();
  }, []);

  const summary = useMemo(() => {
    return payments.reduce(
      (acc, payment) => {
        acc.total += Number(payment.amount || 0);
        acc.paid += Number(payment.paid_amount || 0);
        acc.balance += Number(payment.balance || 0);
        return acc;
      },
      { total: 0, paid: 0, balance: 0 }
    );
  }, [payments]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Payments</h1>
          <p className="mt-2 text-slate-600">Track school payments, due balances, and fee statements.</p>
        </div>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm text-slate-500">Total Fees</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">KES {summary.total.toFixed(2)}</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm text-slate-500">Total Paid</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">KES {summary.paid.toFixed(2)}</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm text-slate-500">Balance Due</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">KES {summary.balance.toFixed(2)}</p>
        </div>
      </div>
      <div className="space-y-4">
        {payments.map((payment) => (
          <div key={payment.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-slate-900">{payment.fee_type || 'Fee record'}</h2>
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700">{payment.status}</span>
            </div>
            <p className="mt-2 text-slate-600">Student ID: {payment.student_id}</p>
            <p className="mt-1 text-slate-600">Term: {payment.term} {payment.year}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div>
                <p className="text-sm text-slate-500">Amount</p>
                <p className="text-lg font-medium text-slate-900">KES {Number(payment.amount || 0).toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Paid</p>
                <p className="text-lg font-medium text-slate-900">KES {Number(payment.paid_amount || 0).toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Balance</p>
                <p className="text-lg font-medium text-slate-900">KES {Number(payment.balance || 0).toFixed(2)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentsPage;

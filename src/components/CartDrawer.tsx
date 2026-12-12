import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Store,
  Mail,
  User,
  Loader2,
  Banknote,
  Smartphone,
  Info,
  AlertCircle,
} from 'lucide-react';
import type { BrownieProduct } from '../data/brownies';

export interface CartItem {
  key: string;
  product: BrownieProduct;
  boxLabel: string;
  unitPriceInr: number;
  quantity: number;
}

export type DemoPaymentMethod = 'Cash' | 'UPI';

export interface DemoConfirmedOrder {
  orderId: string;
  customerName: string;
  customerEmail: string;
  items: {
    productId: string;
    name: string;
    boxLabel: string;
    quantity: number;
    unitPriceInr: number;
    subtotalInr: number;
  }[];
  totalCount: number;
  grandTotal: number;
  paymentMethod: DemoPaymentMethod;
  createdAt: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'success';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<DemoPaymentMethod>('UPI');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] =
    useState<DemoConfirmedOrder | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const totalItemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const itemsSubtotal = items.reduce(
    (sum, item) => sum + item.unitPriceInr * item.quantity,
    0,
  );
  const packagingFee = 0;
  const grandTotal = itemsSubtotal + packagingFee;

  const handleProceedToCheckout = () => {
    setErrors({});
    setSubmitError(null);
    setStep('checkout');
  };

  const handleConfirmOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = customerName.trim();
    const trimmedEmail = customerEmail.trim();
    const nextErrors: { name?: string; email?: string } = {};

    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.name = 'Please enter a demo full name (at least 2 characters).';
    }
    if (!trimmedEmail) {
      nextErrors.email = 'Please enter a demo email address.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email =
        'Please enter a valid email format (e.g. demo@example.com).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: trimmedName,
          customerEmail: trimmedEmail,
          paymentMethod,
          items: items.map((item) => ({
            productId: item.product.id,
            boxLabel: item.boxLabel,
            quantity: item.quantity,
          })),
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        order?: DemoConfirmedOrder;
        error?: string;
      } | null;

      if (!response.ok || !payload?.order) {
        setSubmitError(
          payload?.error ||
            'Unable to complete the demo checkout right now. Please try again.',
        );
        return;
      }

      setConfirmedOrder(payload.order);
      setStep('success');
      setCustomerName('');
      setCustomerEmail('');
      setErrors({});
      onClearCart();
    } catch {
      setSubmitError(
        'Network error while contacting the server. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (isSubmitting) return;
    setStep('cart');
    setErrors({});
    setSubmitError(null);
    setConfirmedOrder(null);
    onClose();
  };

  const handleBrowseMenu = () => {
    handleClose();
    const el = document.getElementById('brownies');
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[#1D0D07]/55 backdrop-blur-[2px]"
          />

          {/* Slide-over Cart & Demo Checkout Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Cart and Demo Checkout"
            initial={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-[#FFF8F0] text-[#2D150E] h-full flex flex-col shadow-2xl border-l border-[#2D150E]/12"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#2D150E]/12 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' ? (
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => setStep('cart')}
                    aria-label="Back to cart"
                    className="w-8 h-8 rounded-lg bg-[#F6E3CE]/70 hover:bg-[#F5B4C9] text-[#2D150E] flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                ) : (
                  <ShoppingBag className="w-5 h-5 text-[#2D150E]" aria-hidden="true" />
                )}
                <div>
                  <h2 className="font-display font-extrabold text-xl leading-none">
                    {step === 'checkout'
                      ? 'Demo Checkout'
                      : step === 'success'
                        ? 'Demo Order Confirmed'
                        : 'Your BrownieBox'}
                  </h2>
                  {step === 'cart' && totalItemCount > 0 && (
                    <p className="text-xs font-medium text-[#8D5B4C] mt-1 tabular-nums">
                      {totalItemCount}{' '}
                      {totalItemCount === 1 ? 'brownie' : 'brownies'} selected
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleClose}
                aria-label="Close shopping cart"
                className="w-10 h-10 rounded-xl bg-[#F6E3CE]/70 hover:bg-[#F5B4C9] text-[#2D150E] flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Subtle Demo Notice Inside Drawer */}
            <div className="px-6 py-2.5 bg-[#FDF0F5] border-b border-[#2D150E]/10 flex items-center gap-2 text-[11px] font-semibold text-[#5D2E1E]">
              <Info className="w-3.5 h-3.5 text-[#2D150E] shrink-0" aria-hidden="true" />
              <span>
                DEMO PROJECT — Not a real shop. No real orders, payments, or
                emails.
              </span>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {step === 'success' && confirmedOrder ? (
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.96, y: 14 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="py-3 space-y-5"
                >
                  <div className="text-center">
                    <motion.div
                      initial={
                        shouldReduceMotion ? undefined : { scale: 0.6, rotate: -8 }
                      }
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                      className="w-16 h-16 mx-auto rounded-2xl bg-[#F5B4C9] text-[#2D150E] flex items-center justify-center mb-4 shadow-sm"
                    >
                      <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
                    </motion.div>
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#8D5B4C]">
                      Demo Confirmation · Portfolio Prototype
                    </p>
                    <h3 className="mt-1 font-display font-extrabold text-2xl text-[#2D150E]">
                      Thank You, {confirmedOrder.customerName}
                    </h3>
                    <p className="mt-2 inline-block px-3.5 py-1.5 rounded-lg bg-[#2D150E] text-[#FFF8F0] font-mono text-xs font-bold tracking-wider">
                      Order ID: {confirmedOrder.orderId}
                    </p>
                  </div>

                  {/* Demo Customer Summary */}
                  <div className="p-4 rounded-2xl bg-[#FDF0F5] border border-[#2D150E]/12 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#8D5B4C]">
                        Demo Customer
                      </span>
                      <span className="font-bold text-[#2D150E]">
                        {confirmedOrder.customerName}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs gap-3">
                      <span className="font-semibold text-[#8D5B4C] shrink-0">
                        Demo Email
                      </span>
                      <span className="font-bold text-[#2D150E] truncate">
                        {confirmedOrder.customerEmail}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs gap-3">
                      <span className="font-semibold text-[#8D5B4C] shrink-0">
                        Selected Option
                      </span>
                      <span className="font-bold text-[#2D150E]">
                        {confirmedOrder.paymentMethod} at Stall (Demo Only)
                      </span>
                    </div>
                  </div>

                  {/* Itemized Order Summary */}
                  <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#2D150E]/10 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8D5B4C]">
                      Simulated Order Summary ({confirmedOrder.totalCount}{' '}
                      {confirmedOrder.totalCount === 1 ? 'item' : 'items'})
                    </p>
                    <ul className="space-y-2 text-xs">
                      {confirmedOrder.items.map((item, idx) => (
                        <li
                          key={`${item.name}-${idx}`}
                          className="flex items-center justify-between gap-2 text-[#2D150E]"
                        >
                          <span className="truncate">
                            {item.quantity} × {item.name}
                          </span>
                          <span className="font-bold tabular-nums shrink-0">
                            ₹{item.subtotalInr}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2.5 border-t border-[#2D150E]/10 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-[#2D150E]">
                        Simulated Total
                      </span>
                      <span className="font-display font-extrabold text-xl text-[#2D150E] tabular-nums">
                        ₹{confirmedOrder.grandTotal}
                      </span>
                    </div>
                  </div>

                  {/* Clear Demo Safety Message */}
                  <div className="p-4 rounded-2xl bg-[#F6E3CE]/65 border border-[#2D150E]/12 flex items-start gap-3">
                    <Store
                      className="w-5 h-5 text-[#2D150E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-xs text-[#2D150E] leading-relaxed font-medium">
                      <strong className="font-bold">
                        Demo Only — No real payment:
                      </strong>{' '}
                      This is a simulated portfolio checkout ({confirmedOrder.paymentMethod}{' '}
                      at stall preview). No real order was saved, no email was
                      sent, and no money was charged.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full py-3.5 min-h-[46px] rounded-xl bg-[#2D150E] text-[#FFF8F0] text-sm font-bold hover:bg-[#422015] transition-colors cursor-pointer"
                  >
                    Continue Exploring Demo
                  </button>
                </motion.div>
              ) : step === 'checkout' ? (
                <motion.form
                  id="browniebox-checkout-form"
                  onSubmit={handleConfirmOrder}
                  noValidate
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 18 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-5"
                >
                  {submitError && (
                    <div
                      role="alert"
                      className="p-4 rounded-2xl bg-red-50 border border-red-300 text-red-900 text-xs font-medium flex items-start gap-2.5 leading-relaxed"
                    >
                      <AlertCircle
                        className="w-4 h-4 text-red-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Demo Customer Details (Full Name + Email Address ONLY) */}
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="checkout-full-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#2D150E] mb-1.5"
                      >
                        Demo Customer Name <span aria-hidden="true">*</span>
                      </label>
                      <div className="relative">
                        <User
                          className="w-4 h-4 text-[#8D5B4C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="checkout-full-name"
                          type="text"
                          required
                          disabled={isSubmitting}
                          autoComplete="name"
                          value={customerName}
                          onChange={(e) => {
                            setCustomerName(e.target.value);
                            if (errors.name) {
                              setErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                          placeholder="e.g. Demo Guest"
                          aria-invalid={Boolean(errors.name)}
                          className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#FFFDF9] border text-sm text-[#2D150E] placeholder:text-[#8D5B4C]/60 focus:outline-none disabled:opacity-60 ${
                            errors.name
                              ? 'border-red-600 focus:border-red-600'
                              : 'border-[#2D150E]/20 focus:border-[#2D150E]'
                          }`}
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-semibold text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#2D150E] mb-1.5"
                      >
                        Demo Email Address <span aria-hidden="true">*</span>
                      </label>
                      <div className="relative">
                        <Mail
                          className="w-4 h-4 text-[#8D5B4C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="checkout-email"
                          type="email"
                          required
                          disabled={isSubmitting}
                          autoComplete="email"
                          value={customerEmail}
                          onChange={(e) => {
                            setCustomerEmail(e.target.value);
                            if (errors.email) {
                              setErrors((prev) => ({
                                ...prev,
                                email: undefined,
                              }));
                            }
                          }}
                          placeholder="e.g. guest@example.com"
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#FFFDF9] border text-sm text-[#2D150E] placeholder:text-[#8D5B4C]/60 focus:outline-none disabled:opacity-60 ${
                            errors.email
                              ? 'border-red-600 focus:border-red-600'
                              : 'border-[#2D150E]/20 focus:border-[#2D150E]'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-semibold text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Interactive Demo Payment Option Selector (Cash / UPI — Demo Only) */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#2D150E]">
                        Payment Option (At Stall)
                      </span>
                      <span className="text-[11px] font-bold text-[#8D5B4C]">
                        Demo Only — No real payment
                      </span>
                    </div>

                    <div
                      role="radiogroup"
                      aria-label="Select demo payment option"
                      className="grid grid-cols-2 gap-3"
                    >
                      {(
                        [
                          {
                            id: 'Cash' as const,
                            label: 'Cash',
                            sub: 'Demo Only',
                            Icon: Banknote,
                          },
                          {
                            id: 'UPI' as const,
                            label: 'UPI',
                            sub: 'Demo Only',
                            Icon: Smartphone,
                          },
                        ] as const
                      ).map(({ id, label, sub, Icon }) => {
                        const selected = paymentMethod === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            disabled={isSubmitting}
                            onClick={() => setPaymentMethod(id)}
                            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                              selected
                                ? 'bg-[#2D150E] text-[#FFF8F0] border-[#2D150E] shadow-sm'
                                : 'bg-[#FFFDF9] text-[#2D150E] border-[#2D150E]/18 hover:border-[#2D150E]/45'
                            }`}
                          >
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                selected ? 'text-[#F5B4C9]' : 'text-[#8D5B4C]'
                              }`}
                              aria-hidden="true"
                            />
                            <div>
                              <span className="block text-xs font-bold leading-tight">
                                {label}
                              </span>
                              <span
                                className={`block text-[10px] mt-0.5 ${
                                  selected
                                    ? 'text-[#FFF8F0]/75'
                                    : 'text-[#8D5B4C]'
                                }`}
                              >
                                {sub}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Order Summary Preview */}
                  <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#2D150E]/12 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8D5B4C]">
                      Order Summary ({totalItemCount}{' '}
                      {totalItemCount === 1 ? 'item' : 'items'})
                    </p>
                    <ul className="space-y-2 text-xs">
                      {items.map((item) => (
                        <li
                          key={item.key}
                          className="flex items-center justify-between gap-2 text-[#2D150E]"
                        >
                          <span className="truncate">
                            {item.quantity} × {item.product.name}
                          </span>
                          <span className="font-bold tabular-nums shrink-0">
                            ₹{item.unitPriceInr * item.quantity}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2.5 border-t border-[#2D150E]/10 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-[#2D150E]">
                        Total Amount
                      </span>
                      <span className="font-display font-extrabold text-xl text-[#2D150E] tabular-nums">
                        ₹{grandTotal}
                      </span>
                    </div>
                  </div>

                  {/* Demo Payment Notice */}
                  <div className="p-4 rounded-2xl bg-[#FDF0F5] border border-[#2D150E]/12 flex items-start gap-3">
                    <Store
                      className="w-5 h-5 text-[#2D150E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-xs text-[#2D150E] leading-relaxed font-medium">
                      <strong className="font-bold">
                        Demo Only — No real payment:
                      </strong>{' '}
                      Simulated stall pickup ({paymentMethod}). No UPI PIN, card
                      details, or real money transfer is ever requested.
                    </p>
                  </div>
                </motion.form>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-2xl bg-[#FDF0F5] border border-[#2D150E]/10 flex items-center justify-center mb-4 text-[#5D2E1E]">
                    <ShoppingBag className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-[#2D150E]">
                    Your BrownieBox is Empty
                  </h3>
                  <p className="mt-2 text-sm text-[#5D2E1E] max-w-xs leading-relaxed">
                    Add freshly baked Classic, Walnut, Biscoff, or Chocolate
                    Fudge brownies from our menu to try the interactive demo.
                  </p>
                  <button
                    type="button"
                    onClick={handleBrowseMenu}
                    className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2D150E] text-[#FFF8F0] text-sm font-bold hover:bg-[#422015] transition-colors cursor-pointer"
                  >
                    <span>Browse Brownie Menu</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map((item) => {
                      const itemSubtotal = item.unitPriceInr * item.quantity;
                      return (
                        <motion.li
                          key={item.key}
                          layout={!shouldReduceMotion}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: 12 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, x: 40 }
                          }
                          transition={{ duration: 0.2 }}
                          className="flex gap-4 p-4 rounded-2xl bg-[#FFFDF9] border border-[#2D150E]/10 shadow-xs"
                        >
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="w-20 h-20 rounded-xl object-cover shrink-0 border border-[#2D150E]/10"
                          />
                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-display font-bold text-sm text-[#2D150E] leading-tight">
                                  {item.product.name}
                                </h4>
                                <p className="text-xs text-[#8D5B4C] mt-0.5 tabular-nums">
                                  {item.boxLabel} · ₹{item.unitPriceInr} each
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.key)}
                                aria-label={`Remove ${item.product.name}`}
                                className="p-1.5 rounded-lg text-[#8D5B4C] hover:text-[#2D150E] hover:bg-[#FDF0F5] transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between gap-2">
                              {/* Quantity Stepper */}
                              <div className="inline-flex items-center border border-[#2D150E]/15 rounded-lg bg-[#FFF8F0]">
                                <motion.button
                                  type="button"
                                  whileTap={
                                    shouldReduceMotion ? undefined : { scale: 0.88 }
                                  }
                                  onClick={() => onUpdateQuantity(item.key, -1)}
                                  aria-label={`Decrease quantity of ${item.product.name}`}
                                  className="w-8 h-8 flex items-center justify-center text-[#2D150E] hover:bg-[#F6E3CE]/60 rounded-l-lg cursor-pointer"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </motion.button>
                                <AnimatePresence mode="popLayout" initial={false}>
                                  <motion.span
                                    key={item.quantity}
                                    initial={
                                      shouldReduceMotion
                                        ? undefined
                                        : { scale: 0.75, opacity: 0 }
                                    }
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={
                                      shouldReduceMotion
                                        ? undefined
                                        : { scale: 0.75, opacity: 0 }
                                    }
                                    transition={{ duration: 0.14 }}
                                    className="min-w-[28px] text-center text-xs font-bold tabular-nums"
                                  >
                                    {item.quantity}
                                  </motion.span>
                                </AnimatePresence>
                                <motion.button
                                  type="button"
                                  whileTap={
                                    shouldReduceMotion ? undefined : { scale: 0.88 }
                                  }
                                  onClick={() => onUpdateQuantity(item.key, 1)}
                                  aria-label={`Increase quantity of ${item.product.name}`}
                                  className="w-8 h-8 flex items-center justify-center text-[#2D150E] hover:bg-[#F6E3CE]/60 rounded-r-lg cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </motion.button>
                              </div>

                              {/* Item Subtotal */}
                              <div className="text-right">
                                <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#8D5B4C]">
                                  Subtotal
                                </span>
                                <span className="font-display font-extrabold text-sm tabular-nums text-[#2D150E]">
                                  ₹{itemSubtotal}
                                </span>
                              </div>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer Actions */}
            {step === 'cart' && items.length > 0 && (
              <div className="p-6 border-t border-[#2D150E]/12 bg-[#FFFDF9] space-y-2.5">
                <div className="flex items-center justify-between text-sm text-[#5D2E1E]">
                  <span>
                    Items Subtotal ({totalItemCount}{' '}
                    {totalItemCount === 1 ? 'item' : 'items'})
                  </span>
                  <span className="font-semibold tabular-nums">
                    ₹{itemsSubtotal}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-[#5D2E1E]">
                  <span>Artisanal Keepsake Box</span>
                  <span className="font-semibold text-[#2D150E]">
                    Complimentary
                  </span>
                </div>
                <div className="pt-3 border-t border-[#2D150E]/10 flex items-center justify-between text-base font-extrabold text-[#2D150E]">
                  <span>Grand Total</span>
                  <span className="font-display text-2xl tabular-nums">
                    ₹{grandTotal}
                  </span>
                </div>

                <motion.button
                  type="button"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  onClick={handleProceedToCheckout}
                  className="w-full mt-3 inline-flex items-center justify-center gap-2 py-3.5 min-h-[48px] rounded-xl bg-[#2D150E] text-[#FFF8F0] font-display font-bold text-sm tracking-wide hover:bg-[#422015] transition-colors cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 text-[#F5B4C9]" aria-hidden="true" />
                </motion.button>
              </div>
            )}

            {step === 'checkout' && items.length > 0 && (
              <div className="p-6 border-t border-[#2D150E]/12 bg-[#FFFDF9] space-y-3">
                <motion.button
                  type="submit"
                  form="browniebox-checkout-form"
                  disabled={isSubmitting}
                  whileHover={
                    shouldReduceMotion || isSubmitting
                      ? undefined
                      : { scale: 1.01 }
                  }
                  whileTap={
                    shouldReduceMotion || isSubmitting
                      ? undefined
                      : { scale: 0.98 }
                  }
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 min-h-[48px] rounded-xl bg-[#2D150E] text-[#FFF8F0] font-display font-bold text-sm tracking-wide hover:bg-[#422015] transition-colors cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Simulating Demo Order...</span>
                    </>
                  ) : (
                    <>
                      <span className="tabular-nums">
                        Complete Demo Order · ₹{grandTotal}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 text-[#F5B4C9]"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </motion.button>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => setStep('cart')}
                  className="w-full py-2.5 text-xs font-bold text-[#5D2E1E] hover:text-[#2D150E] transition-colors cursor-pointer disabled:opacity-50"
                >
                  Back to Cart
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

import { useNavigate } from 'react-router-dom';
import { XCircle, ShoppingCart, Home } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function CancelPage() {
  const navigate = useNavigate();

  return (
    <>   
    <Helmet>
      <title>MSB Energy - Payment Cancelled</title>
      <meta name="description" content="Your payment was cancelled. No charges have been made. Return to your cart or continue shopping." />
    </Helmet>

    <div className="min-h-screen bg-[#fafaf8] flex items-center justify-center px-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] p-10 text-center shadow-2xl shadow-stone-100/50 border border-gray-50 relative overflow-hidden">
        
        {/* Background Decorative Gradients */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-red-50 rounded-full blur-3xl opacity-60" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-stone-50 rounded-full blur-3xl opacity-60" />

        {/* Cancel Icon */}
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-8">
          <XCircle className="w-14 h-14 text-red-400" strokeWidth={1.5} />
        </div>

        <h1 className="text-3xl font-black text-stone-700 mb-3 tracking-tight">
          Payment Cancelled
        </h1>
        
        <p className="text-gray-500 mb-10 leading-relaxed text-[15px]">
          Your payment was not processed. No charges have been made. Feel free to return to your cart or continue shopping.
        </p>
        
        <div className="flex flex-col gap-4">
          {/* Orange primary button */}
          <button 
            onClick={() => navigate('/cart')}
            className="w-full bg-[#f97316] text-white font-black py-4 rounded-2xl hover:bg-orange-600 transition-all shadow-xl shadow-orange-200 active:scale-[0.98] flex items-center justify-center gap-2 group"
          >
            <ShoppingCart className="w-5 h-5 group-hover:animate-bounce" />
            Back to Cart
          </button>
          
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-white text-gray-400 font-bold py-4 rounded-2xl hover:bg-gray-50 hover:text-gray-600 transition-all flex items-center justify-center gap-2 border border-gray-100 active:scale-[0.98]"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </button>
        </div>
      </div>
    </div>
    </>
  );
}
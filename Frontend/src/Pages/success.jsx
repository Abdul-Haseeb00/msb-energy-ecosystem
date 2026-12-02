import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, Home } from 'lucide-react'; // Lucide icons import kiye
import { Helmet } from 'react-helmet-async'; // Helmet import kiya for SEO

export default function Success() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const sessionId = searchParams.get('session_id');

  // Page load hote hi agar koi extra logic chalani ho (e.g. cart clear karna)
  useEffect(() => {
    if (!sessionId) {
      console.log("No session ID found");
    }
  }, [sessionId]);

  return (
    <>
    <Helmet>
      <title>Payment Successful - MSB Energy</title>
      <meta name="description" content="Thank you for your purchase! Your payment was successful. View your orders or return to the homepage." />
    </Helmet>     
    <div className="min-h-screen bg-[#fafaf8] flex items-center justify-center px-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] p-10 text-center shadow-2xl shadow-orange-100/50 border border-gray-50 relative overflow-hidden">
        
        {/* Background Decorative Gradient */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-50 rounded-full blur-3xl opacity-60" />
        
        {/* Animated Icon Container */}
        <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 relative">
          <CheckCircle2 className="w-14 h-14 text-green-500" strokeWidth={1.5} />
          <div className="absolute inset-0 rounded-full border-2 border-green-100 animate-ping opacity-20" />
        </div>

        <h1 className="text-3xl font-black text-gray-900 mb-3 tracking-tight">
          Payment Successful!
        </h1>
        
        <p className="text-gray-500 mb-10 leading-relaxed text-[15px]">
          Thank you for your purchase. Your order is being processed and you will receive an update shortly.
        </p>
        
        <div className="flex flex-col gap-4">
          <button 
            onClick={() => navigate('/orders')}
            className="w-full bg-[#ff7a21] text-white font-black py-4 rounded-2xl hover:bg-orange-600 transition-all shadow-xl shadow-orange-200 active:scale-[0.98] flex items-center justify-center gap-2 group"
          >
            <ShoppingBag className="w-5 h-5 group-hover:animate-bounce" />
            View My Orders
          </button>
          
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-white text-gray-400 font-bold py-4 rounded-2xl hover:bg-gray-50 hover:text-gray-600 transition-all flex items-center justify-center gap-2 border border-gray-100 active:scale-[0.98]"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </button>
        </div>

        {/* Footer Info */}
        {sessionId && (
          <div className="mt-8 pt-6 border-t border-gray-50">
            <p className="text-[10px] text-gray-300 uppercase tracking-[0.2em] font-bold">
              Transaction Verified
            </p>
            <p className="text-[9px] text-gray-200 mt-1 truncate px-10">
              ID: {sessionId}
            </p>
          </div>
        )}
      </div>
    </div>
    </>
  );
}
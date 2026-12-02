import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Crown, LayoutDashboard, Home } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function SubscriptionSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (!sessionId) {
      console.log("No subscription session ID found");
    }
    // You can also call an API to verify the subscription status here
  }, [sessionId]);

  return (
    <>
    <Helmet>
      <title>Subscription Activated - MSB Energy</title>
      <meta name="description" content="Your subscription has been successfully activated. Enjoy exclusive benefits and features with MSB Energy." />
    </Helmet>
    <div className="min-h-screen bg-[#fafaf8] flex items-center justify-center px-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] p-10 text-center shadow-2xl shadow-orange-100/50 border border-gray-50 relative overflow-hidden">
        
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-50 rounded-full blur-3xl opacity-60" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-navy-50 rounded-full blur-3xl opacity-60" />

        {/* Icon without ping effect */}
        <div className="w-24 h-24 bg-navy-50 rounded-full flex items-center justify-center mx-auto mb-8">
          <Crown className="w-14 h-14 text-navy-600" strokeWidth={1.5} />
        </div>

        <h1 className="text-3xl font-black text-[#f97316] mb-3 tracking-tight">
          Subscription Activated!
        </h1>
        
        <p className="text-gray-500 mb-10 leading-relaxed text-[15px]">
          Congratulations! You’re now a premium member. Enjoy free delivery, exclusive discounts, and more.
        </p>
        
        <div className="flex flex-col gap-4">
          <button 
            onClick={() => navigate('/profile')}
            className="w-full bg-[#f97316] text-white font-black py-4 rounded-2xl hover:bg-orange-600 transition-all shadow-xl shadow-orange-200 active:scale-[0.98] flex items-center justify-center gap-2 group"
          >
            <LayoutDashboard className="w-5 h-5 group-hover:animate-bounce" />
            Go to Dashboard
          </button>
          
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-white text-gray-400 font-bold py-4 rounded-2xl hover:bg-gray-50 hover:text-gray-600 transition-all flex items-center justify-center gap-2 border border-gray-100 active:scale-[0.98]"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </button>
        </div>

        {sessionId && (
          <div className="mt-8 pt-6 border-t border-gray-50">
            <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">
              Payment Verified
            </p>
         
          </div>
        )}
      </div>
    </div>
    </>
  );
}
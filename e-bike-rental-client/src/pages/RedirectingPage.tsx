import { useEffect } from "react";

interface RedirectingProps {
  paymentUrl: string;
}

const Redirecting: React.FC<RedirectingProps> = ({ paymentUrl }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = paymentUrl;
    }, 3000);

    return () => clearTimeout(timer);
  }, [paymentUrl]);

  return (
    <div className="flex items-center justify-center min-h-screen text-white w-full">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-500 mx-auto mb-4"></div>
        <h1 className="text-xl font-semibold">Redirecting to Payment...</h1>
        <p className="text-gray-300 mt-2">Please wait a moment</p>
      </div>
    </div>
  );
};

export default Redirecting;

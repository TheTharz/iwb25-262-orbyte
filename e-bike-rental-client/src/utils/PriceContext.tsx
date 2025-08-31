import { createContext, useContext, useState, type ReactNode } from "react";

type PriceContextType = {
  showPrice: (price: number | string) => void;
  closePrice: () => void;
  isOpen: boolean;
  price: number | string | null;
};

const PriceContext = createContext<PriceContextType | undefined>(undefined);

export const PriceProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [price, setPrice] = useState<number | string | null>(null);

  const showPrice = (value: number | string) => {
    setPrice(value);
    if (!isOpen) setIsOpen(true);
  };

  const closePrice = () => {
    setIsOpen(false);
    setPrice(null);
  };

  return (
    <PriceContext.Provider value={{ showPrice, closePrice, isOpen, price }}>
      {children}

      {isOpen && price !== null && (
        <div className="fixed left-6 bottom-6 bg-green-600 text-white shadow-lg text-lg lg:text-3xl font-semibold py-4 w-fit px-8 flex items-center justify-center rounded-lg border-black">
          Rs.{price}
          <button className="ml-2 font-bold text-white" onClick={closePrice}>
            ✕
          </button>
        </div>
      )}
    </PriceContext.Provider>
  );
};

export const usePrice = () => {
  const context = useContext(PriceContext);
  if (!context) throw new Error("usePrice must be used within a PriceProvider");
  return context;
};

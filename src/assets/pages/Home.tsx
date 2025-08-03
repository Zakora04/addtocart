import { useReducer } from "react";

interface Cardprops {
  img: string;
  text: string;
  id: number;
  price?: string;
  AddToCart?: () => void;
}

interface CartItem {
  id: number;
  name: string;
  image: string;
  quantity: number;
  price: string;
}

interface Jumia {
  count: number;
}

type JumiaAction =
  | { type: "increment" }
  | { type: "decrement" }
  | { type: "addToCart"; payload: number }
  | { type: "set"; payload: number };

const reducer = (state: Jumia, action: JumiaAction): Jumia => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };

    case "decrement": {
      const newCount = state.count - 1;
      const max = newCount < 0;
      return {
        ...state,
        count: max ? state.count : newCount,
      };
    }

    case "addToCart":
      return state;

    case "set":
      return { count: action.payload };
    default:
      throw new Error("Unknown Action.");
  }
};

const Shop = ({ img, text, id, price, AddToCart }: Cardprops) => {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  const handleAddToCart = () => {
    if (AddToCart) {
      AddToCart();
      return;
    }

    if (id !== 0 && price !== "") {
      const cartItem: CartItem = {
        id,
        name: text,
        image: img,
        quantity: 1,
        price: "",
      };

     
      const existingCart = localStorage.getItem("cart");
      const cartItems: CartItem[] = existingCart
        ? JSON.parse(existingCart)
        : [];

   
      const existingItem = cartItems.findIndex(
        (item: CartItem) => item.id === id
      );
      let updatedCartItems: CartItem[];

      if (existingItem > -1) {
        
        updatedCartItems = [...cartItems];
        updatedCartItems[existingItem] = {
          ...updatedCartItems[existingItem],
          quantity: updatedCartItems[existingItem].quantity + 1,
        };
      } else {
       
        updatedCartItems = [...cartItems, cartItem];
      }

      
      localStorage.setItem("cart", JSON.stringify(updatedCartItems));
    }

  };

  return (
    <>
      <div className="w-full h-70 bg-red-300">
        <div className="bg-amber-500 w-50 h-70 flex items-center justify-center flex-col">
          <img src={img} className="w-40 h-40" alt={text} />
          <p>{text}</p>

          {price && <p className="font-bold">{price}</p>}
          <div className="flex justify-between items-center w-40">
            <button
              className="bg-green-500 text-white w-10 h-7"
              onClick={() => dispatch({ type: "increment" })}
            >
              +
            </button>
            <span className="text-2xl">{state.count}</span>
            <button
              className="bg-red-500 text-white w-10 h-7"
              onClick={() => dispatch({ type: "decrement" })}
            >
              -
            </button>
            <button
              onClick={handleAddToCart}
              className="p-2 font-semibold cursor-pointer bg-amber-400 rounded-lg lg:text-[16px] md:text-[12px]"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Shop;

import Home from "./Home";
import phone from "../phone.png";
import utensils from "../utensils.jpg";
import gadgets from "../gadgets.png";
import machine from "../machine.png";
import microwave from "../microwave.jpeg";
import Bulb from "../Bulb.jpeg";
import chain from "../chain.jpeg";
import cream from "../cream.jpeg";







const Homemap = () => {
  const Data = [
    {
      Id: 1,
      text: "Phones & Tablets.",
      image: phone,
      price: "₦ 107,550",
    },
    {
      Id: 2,
      text: "Home & Office.",
      image: utensils,
      price: "₦ 15,000",
    },
    {
      Id: 3,
      text: "Mobile appliances.",
      image: gadgets,
      price: "₦ 25,000",
    },
    {
      Id: 4,
      text: "Kitchen appliances.",
      image: machine,
      price: "₦ 30,000",
    },
    {
      Id: 5,
      text: "Kitchen appliances.",
      image: microwave,
      price: "₦ 45,000",
    },
    {
      Id: 6,
      text: "Home & Office.",
      image: Bulb,
      price: "₦ 5,000",
    },
    {
      Id: 7,
      text: "Jewelry.",
      image: chain,
      price: "₦ 50,000",
    },
    {
      Id: 8,
      text: "Beauty.",
      image: cream,
      price: "₦ 8,000",
    },
    {
      Id: 9,
      text: "Kitchen appliances.",
      image: microwave,
      price: "₦ 45,000",
    },
    {
      Id: 10,
      text: "Home & Office.",
      image: Bulb,
      price: "₦ 5,000",
    },
    {
      Id: 11,
      text: "Jewelry.",
      image: chain,
      price: "₦ 50,000",
    },
    {
      Id: 12,
      text: "Beauty.",
      image: cream,
      price: "₦ 8,000",
    },
  ];
  return (
    <>
      <div className="flex flex-wrap justify-center items-center">
        {Data.map((item) => (
          <div key={item.Id} className="">
            <Home img={item.image} text={item.text} id={item.Id} price={item.price} />
          </div>
        ))}
      </div>
    </>
  );
};

export default Homemap;

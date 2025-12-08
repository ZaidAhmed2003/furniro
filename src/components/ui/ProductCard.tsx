import { image9 } from "../../assets/images";

const ProductCard = () => {
  return (
    <div className="flex w-[285px] flex-col">
      <img src={image9} alt="" className="w-full  " />
      <div className="bg-secondary px-2 py-4 pb-6">
        <h3 className="text-2xl font-semibold">Syltherine</h3>
        <span className="text-text-soft font-medium">Stylish cafe chair</span>
        <div className="flex items-center justify-between gap-2">
          <span className="text-heading text-xl font-semibold">
            Rp 2.500.000
          </span>
          <span className="text-text-muted line-through">Rp 3.500.000</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

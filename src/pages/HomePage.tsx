import { Button } from "../components";
import ProductCard from "../components/ui/ProductCard";

const HomePage = () => {
  return (
    <>
      <section className="hero-img h-[85vh] bg-cover bg-center bg-no-repeat">
        <div className="container mx-auto flex h-full max-w-7xl flex-col items-end justify-center px-4">
          <div className="w-full rounded-[10px] bg-[#fff3e3] p-6 pt-16 sm:px-10 md:w-3/4 lg:w-1/2">
            <span className="text-sm font-semibold tracking-widest text-[#333333] sm:text-base">
              New Arrival
            </span>

            <h1 className="mb-4">
              Discover Our <br /> New Collection
            </h1>

            <p className="mb-8 md:text-lg">
              Explore refined furniture that blends comfort, style, and modern
              living — curated to make your home truly yours.
            </p>

            <Button className="border-primary bg-primary hover:text-primary cursor-pointer border-2 px-14 py-4 font-semibold text-white transition-all duration-300 hover:bg-white md:px-18 md:py-5">
              Buy Now
            </Button>
          </div>
        </div>
      </section>
      {/*  */}
      <section className="container mx-auto my-20 max-w-7xl px-6">
        <div className="text-center">
          <h2>Browse The Range</h2>
          <p className="text-text-light md:text-xl">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio,
            doloremque!
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 text-center md:grid-cols-3">
          <div className="flex flex-col space-y-8 space-x-8">
            <img
              src="../src/assets/images/dining.png"
              alt="Dining"
              className="h-120 w-full rounded-lg object-cover"
            />
            <span className="text-2xl font-semibold">Dining</span>
          </div>
          <div className="flex flex-col space-y-8">
            <img
              src="../src/assets/images/living.png"
              alt="Living"
              className="h-120 w-full rounded-lg object-cover"
            />
            <span className="text-2xl font-semibold">Living</span>
          </div>
          <div className="flexs flex-col space-y-8">
            <img
              src="../src/assets/images/bedroom.png"
              alt="Bedroom"
              className="h-120 w-full rounded-lg object-cover"
            />
            <span className="text-2xl font-semibold">Bedroom</span>
          </div>
        </div>
      </section>
      <section className="container mx-auto my-20 px-6">
        <h2 className="mb-12 text-center">Our Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
          <ProductCard />
          <ProductCard />
        </div>
      </section>
    </>
  );
};

export default HomePage; 

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { ChevronRight, Home, Menu, Phone, ShoppingBag } from "lucide-react"

const HomePage = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
    <section className="relative w-full py-12 md:py-24" data-aos="fade-up">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Delicious Food is Waiting For You
              </h1>
              <p className="max-w-[600px] text-zinc-700 md:text-xl">
                Experience the finest culinary delights in town. Fresh ingredients, expert chefs, unforgettable taste.
              </p>
            </div>
            <div>
              <button className="group rounded-full bg-black text-white px-6 py-3 hover:bg-zinc-800">
                View Menu
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
              </button>
            </div>
          </div>
          <div className="flex items-center justify-center" data-aos="zoom-in">
            <img
              src="https://i.pinimg.com/474x/30/37/7f/30377f94dbc8bd5c2828320c7a5db5c8.jpg?height=500&width=500"
              width={500}
              height={500}
              alt="Delicious food bowl with egg and vegetables"
              className="rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
    <section className="w-full py-6">
        <div className="container px-4 md:px-6">
          <div className="flex justify-center space-x-8">
            <div className="flex flex-col items-center space-y-2">
              <div className="rounded-lg bg-white p-3 shadow-sm">
                <Home className="h-6 w-6 text-zinc-700" />
              </div>
              <span className="text-xs font-medium">Home</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="rounded-lg bg-white p-3 shadow-sm">
                <Menu className="h-6 w-6 text-zinc-700" />
              </div>
              <span className="text-xs font-medium">Menu</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="rounded-lg bg-white p-3 shadow-sm">
                <ShoppingBag className="h-6 w-6 text-zinc-700" />
              </div>
              <span className="text-xs font-medium">Order</span>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="rounded-lg bg-white p-3 shadow-sm">
                <Phone className="h-6 w-6 text-zinc-700" />
              </div>
              <span className="text-xs font-medium">Contact</span>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full py-12" data-aos="fade-up">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          <div className="flex items-center space-x-4 rounded-xl bg-white p-4 shadow-sm" data-aos="fade-right">
            <img
              src="https://i.pinimg.com/236x/9f/c1/7e/9fc17eb0e2273d44561c9fa92b2626e3.jpg?height=120&width=120"
              width={120}
              height={120}
              alt="Crab Ramen"
              className="rounded-lg object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Crab Ramen</h3>
                <div className="rounded-full bg-zinc-100 px-2 py-1 text-xs">⭐ 4.8</div>
              </div>
              <p className="text-sm text-zinc-500">Rich broth with fresh crab meat</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-semibold">$12.99</span>
                <button className="rounded-full bg-black px-3 py-1 text-white">+</button>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4 rounded-xl bg-white p-4 shadow-sm" data-aos="fade-left">
            <img
              src="https://i.pinimg.com/236x/1d/c5/e0/1dc5e0b35bacad9f9d2c0b112324646f.jpg?height=120&width=120"
              width={120}
              height={120}
              alt="Chicken Rice"
              className="rounded-lg object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Chicken Rice</h3>
                <div className="rounded-full bg-zinc-100 px-2 py-1 text-xs">⭐ 4.7</div>
              </div>
              <p className="text-sm text-zinc-500">Tender chicken with aromatic rice</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-semibold">$10.99</span>
                <button className="rounded-full bg-black px-3 py-1 text-white">+</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="w-full py-12">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
          <div
            className="flex flex-col justify-center space-y-4"
            data-aos="fade-right"
          >
            <h2 className="text-3xl font-bold tracking-tighter">
              Our team of experienced chefs and culinary professionals create
              memorable dining experiences.
            </h2>
            <p className="text-zinc-700">
              Our restaurant's culinary team works with passion and precision to
              deliver exceptional dishes. From selecting the finest ingredients
              to perfecting each recipe, we're committed to providing an
              outstanding dining experience with every plate we serve.
            </p>
          </div>
          <div
            className="relative flex items-center justify-center"
            data-aos="fade-left"
          >
            <img
              src="https://i.pinimg.com/474x/34/ab/d8/34abd874764ba1501374e0503a5869be.jpg?height=300&width=300"
              width={300}
              height={300}
              alt="Pasta dish"
              className="rounded-xl object-cover"
            />
            <div className="absolute -right-4 -top-4 rounded-lg bg-red-500 px-3 py-1 text-sm font-medium text-white">
              $22.99
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="w-full py-12" data-aos="fade-in">
  <div className="container px-4 md:px-6">
    <h2 className="mb-6 text-2xl font-bold" data-aos="fade-up">Delicious Food</h2>
    <div className="grid gap-6 md:grid-cols-3">
      <div className="rounded-xl bg-white p-4 shadow-sm" data-aos="fade-up" data-aos-delay="100">
        <img
          src="https://i.pinimg.com/236x/9f/c1/7e/9fc17eb0e2273d44561c9fa92b2626e3.jpg?height=160&width=160"
          width={160}
          height={160}
          alt="Crab Ramen"
          className="mx-auto rounded-lg object-cover"
        />
        <div className="mt-4 text-center">
          <h3 className="font-semibold">Crab Ramen</h3>
          <p className="text-sm text-zinc-500">Rich broth with fresh crab</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-semibold">$12.99</span>
            <button size="sm" className="rounded-full bg-black">+</button>
          </div>
        </div>
      </div>
      <div className="rounded-xl bg-white p-4 shadow-sm" data-aos="fade-up" data-aos-delay="200">
        <img
          src="https://i.pinimg.com/236x/3d/f1/a7/3df1a7aca26731875183967b3f44857e.jpg?height=160&width=160"
          width={160}
          height={160}
          alt="Chicken Rice"
          className="mx-auto rounded-lg object-cover"
        />
        <div className="mt-4 text-center">
          <h3 className="font-semibold">Chicken Rice</h3>
          <p className="text-sm text-zinc-500">Tender chicken with rice</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-semibold">$10.99</span>
            <button size="sm" className="rounded-full bg-black">+</button>
          </div>
        </div>
      </div>
      <div className="rounded-xl bg-white p-4 shadow-sm" data-aos="fade-up" data-aos-delay="300">
        <img
          src="https://i.pinimg.com/236x/e1/cd/04/e1cd045cbd7f1a9df4e45d793e031ff2.jpg?height=160&width=160"
          width={160}
          height={160}
          alt="Egg Curry"
          className="mx-auto rounded-lg object-cover"
        />
        <div className="mt-4 text-center">
          <h3 className="font-semibold">Egg Curry</h3>
          <p className="text-sm text-zinc-500">Spicy curry with eggs</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-semibold">$9.99</span>
            <button size="sm" className="rounded-full bg-black">+</button>
          </div>
        </div>
      </div>
    </div>
    <div className="mt-6 flex justify-center" data-aos="fade-up" data-aos-delay="400">
      <div className="flex space-x-2">
        <div className="h-2 w-8 rounded-full bg-black"></div>
        <div className="h-2 w-2 rounded-full bg-zinc-300"></div>
        <div className="h-2 w-2 rounded-full bg-zinc-300"></div>
        <div className="h-2 w-2 rounded-full bg-zinc-300"></div>
      </div>
    </div>
  </div>
</section>
<section className="w-full py-12" data-aos="fade-in">
  <div className="container px-4 md:px-6">
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
      <div className="flex flex-col justify-center space-y-4" data-aos="fade-up">
        <h2 className="text-3xl font-bold tracking-tighter">App is Available</h2>
        <p className="text-zinc-700">
          Download our mobile app to order your favorite dishes anytime, anywhere. Enjoy exclusive offers and
          faster checkout.
        </p>
        <div className="flex flex-col space-y-2 sm:flex-row sm:space-x-4 sm:space-y-0">
          <a
            href="#"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-black px-6 text-sm font-medium text-white shadow transition-colors hover:bg-zinc-900"
          >
            <img
              src="https://i.pinimg.com/236x/02/b5/1d/02b51dc1b1a6daaabc891ae2da4afcd1.jpg?height=24&width=24"
              width={24}
              height={24}
              alt="App Store"
              className="mr-2"
            />
            App Store
          </a>
          <a
            href="#"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-black px-6 text-sm font-medium text-white shadow transition-colors hover:bg-zinc-900"
          >
            <img
              src="https://i.pinimg.com/236x/1f/2d/ce/1f2dce5a903c1ffe0edf3f3e8b1afa43.jpg?height=24&width=24"
              width={24}
              height={24}
              alt="Google Play"
              className="mr-2"
            />
            Google Play
          </a>
        </div>
      </div>
      <div className="flex items-center justify-center" data-aos="fade-up" data-aos-delay="200">
        <img
          src="https://i.pinimg.com/236x/5f/c1/d5/5fc1d5710eab8fcefc322de226fc20f6.jpg?height=300&width=300"
          width={300}
          height={300}
          alt="Mobile app screenshot"
          className="rounded-xl object-cover"
        />
      </div>
    </div>
  </div>
</section>

{/* Reservation */}
<section className="w-full py-12" data-aos="fade-in">
  <div className="container px-4 md:px-6">
    <div className="text-center" data-aos="fade-up">
      <h2 className="text-3xl font-bold tracking-tighter">LET'S TALK</h2>
      <h3 className="mt-2 text-2xl font-semibold">Want to Reserve a table?</h3>
      <p className="mx-auto mt-4 max-w-[600px] text-zinc-700">
        We're a team of professional chefs who are excited about our customers. To learn more about what we're
        doing, feel free to get in touch.
      </p>
      <button 
        className="mt-6 rounded-full bg-black text-white px-6 py-3 text-lg font-medium transition-transform transform hover:bg-zinc-800 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-zinc-500"
        data-aos="zoom-in"
      >
        Contact us now
      </button>
    </div>
  </div>
</section>

    </>
  );
};

export default HomePage;

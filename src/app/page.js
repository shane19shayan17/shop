"use client";

import { useContext, useEffect, useRef, useState } from "react";
import Product from "./Components/Home/product";
import { storeContext } from "@/context/store";


const Home = () => {
  // main context
  const store = useContext(storeContext);

  // for add product to card context array
  const addToCard = (product) => {
    store.setStoreData((prev) => {

      // check if product exist
      const isExist = prev.find((i) => i.id === product.id)

      // if product aleady added
      if (isExist) {
        return prev.map((e) =>
          e.id === product.id
            ? { ...e, number: (e.number || 0) + 1 }
            : e
        );
      }

      // if product does not exist
      else {
        // اگه نبود، اضافه کن
        return [...prev, { ...product, number: 1 }];
      }
    });

    alert(`product ${product.title} added!`);
    console.log(store.storeData);

  };


  // products state
  const [allProducts, setAllProducts] = useState([]);
  const [products, setProducts] = useState([]);

  const loading = useRef()

  // for fetch dataa
  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch("https://fakestoreapi.com/products/");
      const data = await res.json();
      setAllProducts(data);           // همه محصولات
      setProducts(data.slice(0, 8));  // اول فقط ۸ تا نشون بده
    };

    fetchProduct();
  }, []);

  // for change state of products and upgrade them
  useEffect(() => {
    if (!allProducts.length) return; // تا وقتی دیتا نیومده، observer فعال نشه

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setProducts((prev) => [
            ...prev,
            ...allProducts.slice(prev.length, prev.length + 4),
          ]);
        }
      },
      { rootMargin: "20px" }
    );

    if (loading.current) observer.observe(loading.current);

    return () => {
      if (loading.current) observer.unobserve(loading.current);
      observer.disconnect();
    };
  }, [allProducts]);

  return (
    <main className="p-5 bg-[#aa2f59]">

      {/* title */}
      <div className="w-full text-[#fcd97d] px-5 py-3 text-center mb-10 text-3xl">
        <h2>products list :</h2>
      </div>

      {/* products */}
      <div className="flex flex-wrap justify-between gap-y-4">
        {
          products.map((e) => {
            return (
              <Product key={e.id} product={e} addToCard={addToCard} />
            )
          })
        }

        {/* intersection dev */}
      </div>

      <div ref={loading} className="opacity-0 invisible"></div>
    </main>
  );
}

export default Home;
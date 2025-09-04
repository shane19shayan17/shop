"use client"

import { storeContext } from "@/context/store";
import { useContext } from "react";
import CardProduct from "../Components/card/cardProduct";
import Link from "next/link";

const card = () => {

    // get card product from context 
    const store = useContext(storeContext);
    const cardProducts = store.storeData

    // remove from card 
    const removeFromCard = (product) => {
        store.setStoreData([...cardProducts.filter((e) => {
            return (
                e.id !== product.id
            )
        })])
        alert(`product ${product.title} remove from your card`)
    }

    // for update number of pruduct in card + or -
    const changeNumber = (product, sign) => {
        store.setStoreData((prev) => {

            return prev.map((item) => {

                // update only product that we want
                if (item.id === product.id) {
                    return {
                        ...item,
                        number: sign === "+"
                            ? (item.number || 0) + 1
                            : Math.max((item.number || 0) - 1, 0),
                    };
                }

                // else
                return item;
            });

        });
    };

    // total price
    let total = 0;
    cardProducts.forEach((i) => {
        total += i.number * i.price
    })


    return (
        <div className="w-full p-5 bg-[#aa2f59]">

            {/* title */}
            <div className="text-3xl text-black text-center">
                <h2>your card : </h2>
            </div>

            {/* products you have */}
            <div className="p-3 bg-[#ec9a86] mt-10 flex flex-col gap-y-3">
                {
                    cardProducts.length > 0
                        ?
                        cardProducts.map((e) => {
                            return (
                                <CardProduct product={e} remove={removeFromCard} key={e.id} number={changeNumber} />
                            )
                        })
                        :
                        <div className="text-3xl pl-3 text-indigo-600">there is no product in your card yet !!!</div>
                }
            </div>

            {/* back to store & total price */}
            <div className="flex items-center justify-between">

                {/* back */}
                <div>
                    <Link href={"/"} className="px-3 py-1.5 rounded-lg bg-amber-600 mt-8 block w-fit text-3xl text-[#f6c445]">back to store</Link>
                </div>

                {/* total price */}
                <div className="px-3 py-1.5 rounded-lg bg-white text-black mt-8 block w-fit text-3xl">
                    total price : {total.toFixed(2)} $
                </div>

            </div>
        </div>
    );
}

export default card;
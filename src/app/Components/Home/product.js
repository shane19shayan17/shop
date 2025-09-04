import Link from "next/link";

const Product = ({ product, addToCard }) => {



    return (
        <div className="w-[320px] h-[600p] flex flex-col gap-y-3 bg-[#efb1c7] p-4 rounded-lg">

            {/* image */}
            <div className="w-full py-2 px-1 rounded-md bg-[#f4e0ea]">
                <img src={product.image} alt={product.id} className="w-full block h-[200px] object-cover" loading="lazy" />
            </div>

            {/* title */}
            <div className="text-black text-2xl">
                <h2 className="truncate">{product.title}</h2>
                <span className="mt-3 w-fit block pb-1 border-b-2 border-solid border-black">{product.price} $</span>
            </div>

            {/* description */}
            <div className="text-[#c524b5] mt-3 line-clamp-6">
                <p>{product.description}</p>
            </div>

            {/* buttons */}
            <div className="flex items-center gap-x-3 mt-auto">
                <button className="px-3 py-1.5 rounded-lg bg-amber-600" onClick={() => addToCard(product)}>add to card</button>
                <Link href={`/${product.id}`} className="px-3 py-1.5 rounded-lg bg-amber-600 block">more ...</Link>
            </div>

        </div>
    );
}

export default Product;
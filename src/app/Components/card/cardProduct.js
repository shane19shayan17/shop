const CardProduct = ({ product, remove, number }) => {
    return (
        <div className="p-2 bg-[#f3c262] flex items-center gap-x-4">

            {/* image  */}
            <div className="size-[160px] overflow-hidden rounded-lg p-1.5 bg-[#f1e0ce]">
                <img src={product.image} alt="" />
            </div>

            {/* text */}
            <div className="max-w-[600px]">
                <h2 className="text-xl text-black">{product.title}</h2>
                <p className="text-lg text-gray-600 line-clamp-4">{product.description}</p>
            </div>

            <div className="ml-auto mr-4 flex flex-col items-end gap-y-2">

                {/* number of each product */}
                <div className="flex items-center gap-x-1 bg-black w-[140px] justify-between px-2 py-1.5 rounded-lg">
                    <button className="size-8 rounded-lg bg-green-600 text-xl" onClick={() => number(product, "+")}>+</button>
                    <div className="text-xl bg- size-8 content-center text-center rounded-lg">{product.number}</div>
                    <button className="size-8 rounded-lg bg-red-600 text-xl" onClick={() => number(product, "-")}>-</button>
                </div>

                {/* total price of product */}
                <div className="py-1.5 w-[140px] flex items-center justify-center text-xl rounded-lg text-green-400 bg-white">{product.price * product.number} $</div>

                {/* buttons */}
                <div>
                    <button className="w-[140px] flex items-center justify-center py-1.5 rounded-lg bg-white text-black text-3xl" onClick={() => remove(product)}>remove</button>
                </div>
            </div>

        </div>
    );
}

export default CardProduct;
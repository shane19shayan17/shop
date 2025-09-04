import Link from "next/link";

const Productdetails = async ({ params }) => {

    const { productId } = params

    const data = await fetch(`https://fakestoreapi.com/products/${productId}`)
    const res = await data.json()
    console.log(res);


    return (
        <div className="bg-[#efb1c7] w-full p-5 flex flex-col gap-y-4">

            {/* image */}
            <div className="mx-auto w-[300px]">
                <img src={res.image} alt="alt" />
            </div>

            {/* title */}
            <div className="text-black text-4xl mt-10">
                <h2 className="truncate">{res.title}</h2>
                <span className="mt-6 w-fit block pb-1 border-b-2 border-solid border-black">{res.price} $</span>
            </div>

            {/* description */}
            <div className="text-[#c524b5] mt-3 text-3xl">
                <p>{res.description}</p>
            </div>

            {/* buttons */}
            <div className="flex items-center gap-x-3 mt-auto">
                <button className="px-3 py-1.5 rounded-lg bg-amber-600">add to card</button>
                <Link href={"/"} className="block px-3 py-1.5 rounded-lg bg-amber-600">back to store</Link>
            </div>

        </div>
    );
}

export default Productdetails;
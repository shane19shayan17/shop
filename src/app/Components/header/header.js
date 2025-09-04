import Link from "next/link";

const Header = () => {
    return (
        <div className="w-full px-10 py-5 bg-[#e45f2b] flex items-center justify-between">

            {/* name */}
            <div className="text-4xl text-[#f6c445] w-fit">
                <h2><Link href={"https://github.com/shane19shayan17"}>shayan setayande</Link></h2>
            </div>

            {/* links */}
            <div className="flex items-center gap-x-4">

                {/* store */}
                <div>
                    <Link href={"/"} className="px-3 py-1.5 rounded-lg bg-[#f6c445] text-[#e45f2b] text-4xl block">store</Link>
                </div>

                {/* card */}
                <div>
                    <Link href={"/card"} className="px-3 py-1.5 rounded-lg bg-[#f6c445] text-[#e45f2b] text-4xl block">card</Link>
                </div>
            </div>

        </div>
    );
}

export default Header;
export function Section3({ img1, img2, img3, img4 }) {
    return (
        <section className=" bg-gray-50 max-[580px]:pr-10 max-[580px]:pl-10 pt-15 pl-30 pr-30 mb-30">
            <article>
                <div>
                    <h1 className="text-blue-950 max-[580px]:text-center text-3xl">Latest Articles</h1>
                </div>
                <div className="mt-10 flex gap-14 flex-wrap justify-between max-[855px]:justify-center  items-center">
                    <div className="bg-white w-70">
                        <img width='280px' className="h-52" src={img3} alt="" />
                        <div className="p-5">
                            <p className="text-xs text-gray-500">By Claire Robinson</p>
                            <h2 className="text-2xl leading-tight mt-2 mb-2">Receive money in any <br />currecy with no fees</h2>
                            <p className="text-gray-500">The world is getting smaller and <br /> we`re becoming more mobile. So <br />why should you be forced to only <br />recevie money in a single ... </p>
                        </div>
                    </div>
                    <div className="bg-white w-70">
                        <img width='280px' className="h-52" src={img1} alt="" />
                        <div className="p-5">
                            <p className="text-xs text-gray-500">By Claire Robinson</p>
                            <h2 className="text-2xl leading-tight mt-2 mb-2">Receive money in any <br />currecy with no fees</h2>
                            <p className="text-gray-500">The world is getting smaller and <br /> we`re becoming more mobile. So <br />why should you be forced to only <br />recevie money in a single ... </p>
                        </div>
                    </div>
                    <div className="bg-white w-70">
                        <img width='280px' className="h-52" src={img2} alt="" />
                        <div className="p-5">
                            <p className="text-xs text-gray-500">By Claire Robinson</p>
                            <h2 className="text-2xl leading-tight mt-2 mb-2">Receive money in any <br />currecy with no fees</h2>
                            <p className="text-gray-500">The world is getting smaller and <br /> we`re becoming more mobile. So <br />why should you be forced to only <br />recevie money in a single ... </p>
                        </div>
                    </div>
                    <div className="bg-white w-70">
                        <img width='280px' className="h-52" src={img4} alt="" />
                        <div className="p-5">
                            <p className="text-xs text-gray-500">By Claire Robinson</p>
                            <h2 className="text-2xl leading-tight mt-2 mb-2">Receive money in any <br />currecy with no fees</h2>
                            <p className="text-gray-500">The world is getting smaller and <br /> we`re becoming more mobile. So <br />why should you be forced to only <br />recevie money in a single ... </p>
                        </div>
                    </div>
                </div>
            </article>
        </section>
    )
}
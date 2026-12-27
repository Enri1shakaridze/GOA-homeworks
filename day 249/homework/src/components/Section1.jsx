export function Section1({ imgs, dsk }) {
    return (
        <section>
            <article>
                <div className="flex justify-around flex-wrap-reverse items-center -mt-40 -z-10">
                    <div className="max-[530px]:text-center max-[404px]:scale-90">
                        <h1 className="text-5xl text-blue-950 mb-3 font-normal">Next generation <br /> digital banking</h1>
                        <p className="text-gray-400 mt-7 mb-5">Take your finacial life online. Your Digitalbank <br />account will be a one-stop-shop fot spending, saving, <br />budgeting, investing, and much more.</p>
                        <button className="font-semibold mt-1 bg-linear-to-b from-green-500 to-cyan-400 text-white w-35 h-10 rounded-full">
                            Request Invite
                        </button>
                    </div>
                    <div className="stbi -z-1  " style={{ backgroundImage: `url(${dsk})` }}>
                        <img src={imgs} className="mt-30" alt="" />
                    </div>
                </div>
            </article>
        </section>
    )
}
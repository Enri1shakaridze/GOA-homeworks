export function Section2({onlines, budgeting, api, onboarding}){
    return (
        <section className="bg-gray-100 max-[1004px]:mt-10 max-[760px]:pl-15 max-[760px]:pr-15  pb-20 pl-30 pt-20 pr-30">
            <article>
                <div>
                    <h1 className="text-5xl text-blue-950">Why choose Digitalbank?</h1>
                    <p className="max-w-150 mt-5 text-gray-400">We leverage Open Banking to turn your bank account into your financial hub. Control your finances like never before</p>
                </div>
                <div className="flex justify-between max-[641px]:justify-center max-[641px]:text-center flex-wrap gap-10 mt-15">
                    <div className="w-60 max-[641px]:flex max-[641px]:flex-col max-[641px]:justify-center max-[641px]:items-center">
                        <img src={onlines} alt="" />
                        <h2 className="text-2xl mt-5 mb-5">Online Banking</h2>
                        <p className="text-gray-400">Our modern web and mobile <br /> applications allow you to keep <br />track of your finances wherever <br />you are in the world.</p>
                    </div>
                    <div className="w-60 max-[641px]:flex max-[641px]:flex-col max-[641px]:justify-center max-[641px]:items-center">
                        <img src={budgeting} alt="" />
                        <h2 className="text-2xl mt-5 mb-5">Online Banking</h2>
                        <p className="text-gray-400">Our modern web and mobile <br /> applications allow you to keep <br />track of your finances wherever <br />you are in the world.</p>
                    </div>
                    <div className="w-60 max-[641px]:flex max-[641px]:flex-col max-[641px]:justify-center max-[641px]:items-center">
                        <img src={onboarding} alt="" />
                        <h2 className="text-2xl mt-5 mb-5">Online Banking</h2>
                        <p className="text-gray-400">Our modern web and mobile <br /> applications allow you to keep <br />track of your finances wherever <br />you are in the world.</p>
                    </div>
                    <div className="w-60 max-[641px]:flex max-[641px]:flex-col max-[641px]:justify-center max-[641px]:items-center">
                        <img src={api} alt="" />
                        <h2 className="text-2xl mt-5 mb-5">Online Banking</h2>
                        <p className="text-gray-400">Our modern web and mobile <br /> applications allow you to keep <br />track of your finances wherever <br />you are in the world.</p>
                    </div>
                </div>
            </article>
        </section>
    )
}
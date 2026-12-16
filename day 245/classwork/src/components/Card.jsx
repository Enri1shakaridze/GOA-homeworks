export function Card(){
    return (
        <div className="p-5 h-150 w-100 bg-blue-300 flex-col justify-between ">
            <div className="">
                <img width="400px" height="50px" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4cPeIlGeiTguCd_xcphqA2XGlqVCNmwhlxkUmHSOAFw&s=10" alt="" />
            </div>
            <div className="">
                <h3 className="mt-5 text-2xl ">Cafe Barrr</h3>
                <p>⭐⭐⭐⭐⭐ 5.0</p>
            </div>
            <div className="">
                <p>Dhake kafe</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda voluptate unde voluptatem corporis facere eum itaque quos! Natus.</p>
            </div>
            <div className="">
                <h5>Tonights avability</h5>
                <div className="mb-5 mt-5 flex gap-10">
                    <button className="border-2 border-red-100">6:00pm</button>
                    <button className="border-2 border-red-100">7:00pm</button>
                    <button className="border-2 border-red-100">8:00pm</button>
                    <button className="border-2 border-red-100">9:00pm</button>
                </div>
            </div>
            <div className="flex justify-center items-center mt-03">
                <button className="bg-blue-800 w-100 h-8">submit</button>
            </div>
        </div>
    )
}
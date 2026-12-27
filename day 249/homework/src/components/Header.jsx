import Digitalimg from "../images/logo-dark.svg"
export function Header() {

    function hendler() {
        let cx = document.getElementById('cx');
        if (cx.checked) {
            let fdiv = document.querySelector('.fdiv')
            fdiv.style.display = 'none'
        }else{
            let fdiv = document.querySelector('.fdiv')
            fdiv.style.display = 'flex'
        }
    }

    return (
        <header className="bg-white h-25 flex justify-center items-center">
            <div className="fdiv hidden justify-center items-center">
                <nav className="flex flex-col decoration-0">
                    <ul className="flex flex-col  gap-10 justify-center items-center">
                        <li className="hover:cursor-pointer text-gray-600">Home</li>
                        <li className="hover:cursor-pointer text-gray-600">About</li>
                        <li className="hover:cursor-pointer text-gray-600">Contact</li>
                        <li className="hover:cursor-pointer text-gray-600">Blog</li>
                        <li className="hover:cursor-pointer text-gray-600">Careers</li>
                    </ul>
                </nav>
            </div>
            <div className="w-[80%] flex justify-between items-center">
                <div className="w-50 ">
                    <img className="w-50 " src={Digitalimg} alt="" />
                </div>
                <div className=" max-[1040px]:hidden">
                    <nav className="flex decoration-0">
                        <ul className="flex gap-15">
                            <li className="hover:cursor-pointer hover:border-green-500 hover:border-b-4 hover:pb-8 hover:-mb-9 transition-colors text-gray-600">Home</li>
                            <li className="hover:cursor-pointer hover:border-green-500 hover:border-b-4 hover:pb-8 hover:-mb-9 transition-colors text-gray-600">About</li>
                            <li className="hover:cursor-pointer hover:border-green-500 hover:border-b-4 hover:pb-8 hover:-mb-9 transition-colors text-gray-600">Contact</li>
                            <li className="hover:cursor-pointer hover:border-green-500 hover:border-b-4 hover:pb-8 hover:-mb-9 transition-colors text-gray-600">Blog</li>
                            <li className="hover:cursor-pointer hover:border-green-500 hover:border-b-4 hover:pb-8 hover:-mb-9 transition-colors text-gray-600">Careers</li>
                        </ul>
                    </nav>
                </div>
                <div>
                    <button className="bg-linear-to-b from-green-500 to-cyan-400 text-white w-35 h-10 rounded-full max-[480px]:hidden">
                        Request Invite
                    </button>
                    <input type="checkbox" className="hidden" id="cx" />
                    <label htmlFor="cx" onClick={hendler} className="hidden max-[480px]:flex flex-col gap-0.5">
                        <span className="bg-black w-6 h-0.5 rounded-xl"></span>
                        <span className="bg-black w-6 h-0.5 rounded-xl mt-1"></span>
                        <span className="bg-black w-6 h-0.5 rounded-xl mt-1"></span>
                    </label>
                </div>
            </div>
        </header>
    )
}
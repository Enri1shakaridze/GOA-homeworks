import imgd from '../images/logo-light.svg'
import youtube from '../images/icon-youtube.svg'
import pinterest from '../images/icon-pinterest.svg'
import facebook from '../images/icon-facebook.svg'
import twitter from '../images/icon-twitter.svg'
import insta from '../images/icon-instagram.svg'
export function Footer() {
    return (
        <footer className="bg-blue-950 max-[761px]:h-60 max-[560px]:h-70 h-50 p-10 max-[530px]:h-99">
            <div className='flex justify-around max-[761px]:justify-between flex-wrap max-[532px]:gap-5'>
                <div>
                    <img src={imgd} alt="" />
                    <div className='flex gap-5 mt-10'>
                        <img src={facebook} alt="" />
                        <img src={youtube} alt="" />
                        <img src={twitter} alt="" />
                        <img src={pinterest} alt="" />
                        <img src={insta} alt="" />
                    </div>
                </div>
                <div className='flex gap-25 text-white'>
                    <div>
                        <nav className='flex flex-col gap-5'>
                            <p>About us</p>
                            <p>Contact</p>
                            <p>Blog</p>
                        </nav>
                    </div>
                    <div>
                        <nav className='flex flex-col gap-5'>
                            <p>Careers</p>
                            <p>Support</p>
                            <p>Privacy Policy</p>
                        </nav>
                    </div>
                </div>
                <div>
                    <button className="bg-linear-to-b from-green-500 to-cyan-400 text-white w-35 h-10 rounded-full">
                        Request Invite
                    </button>
                    <p className='text-gray-400 mt-5'>© Digitalbank. All Rights Reserved</p>
                </div>
            </div>
        </footer>
    )

}
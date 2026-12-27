import teleph from "../images/image-mockups.png"
import intrd from "../images/bg-intro-desktop.svg"
import icononline from "../images/icon-online.svg"
import iconbudgeting from "../images/icon-budgeting.svg"
import icononboarding from "../images/icon-onboarding.svg"
import resturant from "../images/image-restaurant.jpg"
import plane from "../images/image-plane.jpg"
import currency from "../images/image-currency.jpg"
import confetti from "../images/image-confetti.jpg"
import iconapi from "../images/icon-api.svg"
import { Section1 } from "./Section1"
import { Section2 } from "./Section2"
import { Section3 } from "./Section3"
export function Main(){

    return (
        <main>
            <Section1 imgs={teleph} dsk={intrd}/>
            <Section2 onlines={icononline} budgeting={iconbudgeting} onboarding={icononboarding} api={iconapi}/>
            <Section3 img1={resturant} img2={plane} img3={currency} img4={confetti}/>
        </main>
    )
}
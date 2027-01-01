import { StaticImageData } from "next/image";
import { MemberCardProps } from "../components/MemberCard";
import { TeamTerm } from "../components/TeamRoster";

import pioneerAvatar from "../public/imgs/headshots/pioneer-avatar.png";
import wilsonCheng from "../public/imgs/headshots/Wilson_Cheng - Wilson Cheng.jpeg";
import allenAbraham from "../public/imgs/headshots/Allen_Abraham - Allen Abraham.jpeg";
import neilMa from "../public/imgs/headshots/Neil_Ma - Neil Ma.jpeg";
import ryanWang from "../public/imgs/headshots/pioneer/ryan-wang.jpg";
import ianKwong from "../public/imgs/headshots/pioneer/ian-kwong.jpg";
import navkaranHanda from "../public/imgs/headshots/pioneer/navkaran-handa.jpg";
import sardorMirkomilov from "../public/imgs/headshots/pioneer/sardor-mirkomilov.jpg";
import ramyWahib from "../public/imgs/headshots/pioneer/ramy-wahib.jpg";
import emilyJing from "../public/imgs/headshots/pioneer/emily-jing.jpg";
import joannaChen from "../public/imgs/headshots/pioneer/joanna-chen.jpg";
import rijulChaddha from "../public/imgs/headshots/pioneer/rijul-chaddha.jpg";
import kadirAlpay from "../public/imgs/headshots/pioneer/kadir-alpay.jpg";
import willChoi from "../public/imgs/headshots/pioneer/will-choi.jpg";
import nitishReddy from "../public/imgs/headshots/pioneer/nitish-reddy.jpg";
import saminHussain from "../public/imgs/headshots/pioneer/samin-hussain.jpg";
import georgeGirgis from "../public/imgs/headshots/pioneer/george-girgis.jpg";
import andrewSaweras from "../public/imgs/headshots/pioneer/andrew-saweras.jpg";
import maxLi from "../public/imgs/headshots/pioneer/max-li.jpg";
import jacobKim from "../public/imgs/headshots/pioneer/jacob-kim.jpg";
import henryLee from "../public/imgs/headshots/pioneer/henry-lee.jpg";
import yusefAziz from "../public/imgs/headshots/pioneer/yusef-aziz.jpg";
import harryLiu from "../public/imgs/headshots/pioneer/harry-liu.jpg";
import aidanSemple from "../public/imgs/headshots/pioneer/aidan-semple.jpg";
import alexandreBombardier from "../public/imgs/headshots/pioneer/alexandre-bombardier.jpg";
import carterSim from "../public/imgs/headshots/pioneer/carter-sim.jpg";
import danielShao from "../public/imgs/headshots/pioneer/daniel-shao.jpg";
import ianVanDenSteen from "../public/imgs/headshots/pioneer/ian-van-den-steen.jpg";
import isabellaPhan from "../public/imgs/headshots/pioneer/isabella-phan.jpg";
import matthewLee from "../public/imgs/headshots/pioneer/matthew-lee.jpg";
import rayanShakeel from "../public/imgs/headshots/pioneer/rayan-shakeel.jpg";
import luotongShi from "../public/imgs/headshots/pioneer/luotong-shi.jpg";
import reneeXu from "../public/imgs/headshots/pioneer/renee-xu.jpg";
import julieYang from "../public/imgs/headshots/pioneer/julie-yang.jpg";
import shivamKhatri from "../public/imgs/headshots/pioneer/shivam-khatri.jpg";
import victorYu from "../public/imgs/headshots/pioneer/victor-yu.jpg";
import lucasLee from "../public/imgs/headshots/pioneer/lucas-lee.jpg";
import farhaanKhan from "../public/imgs/headshots/pioneer/farhaan-khan.jpg";
import lawrenceZou from "../public/imgs/headshots/pioneer/lawrence-zou.jpg";
import danielZhang from "../public/imgs/headshots/pioneer/daniel-zhang.jpg";
import nickolasBarandich from "../public/imgs/headshots/pioneer/nickolas-barandich.jpg";
import abbasSyed from "../public/imgs/headshots/pioneer/abbas-syed.jpg";
import maxYuan from "../public/imgs/headshots/pioneer/max-yuan.jpg";
import aydanLing from "../public/imgs/headshots/pioneer/aydan-ling.jpg";
import seanYang from "../public/imgs/headshots/pioneer/sean-yang.jpg";
import matthewLongYang from "../public/imgs/headshots/pioneer/matthew-long-yang.jpg";
import alexLewandowski from "../public/imgs/headshots/pioneer/alex-lewandowski.jpg";
import andreHoe from "../public/imgs/headshots/pioneer/andre-hoe.jpg";
import nicoRotella from "../public/imgs/headshots/pioneer/nico-rotella.jpg";
import leahChen from "../public/imgs/headshots/pioneer/leah-chen.jpg";
import juliaChen from "../public/imgs/headshots/pioneer/julia-chen.jpg";
import soniaOlar from "../public/imgs/headshots/pioneer/sonia-olar.jpg";
import johnsonYep from "../public/imgs/headshots/pioneer/johnson-yep.jpg";
import bhavyaKurseja from "../public/imgs/headshots/pioneer/bhavya-kurseja.jpg";

// Use pioneerAvatar for members without a headshot. linkedinId is the part of
// the profile URL after linkedin.com/in/; leave it out for an unlinked card.
const member = (
    firstName: string,
    lastName: string,
    position: string,
    imageSrc: StaticImageData,
    linkedinId?: string
): MemberCardProps => ({
    firstName,
    lastName,
    position,
    imageSrc,
    description: "",
    linkedin: linkedinId && `https://www.linkedin.com/in/${linkedinId}/`,
});

const F26_LEADS: MemberCardProps[] = [
    member("Wilson", "Cheng", "Co-Captain & Pioneer Director", wilsonCheng, "wilson-cheng-a3943a299"),
    member("Allen", "Abraham", "Perception Lead", allenAbraham, "allenabraham106"),
    member("Neil", "Ma", "Mechanical Co-Lead", neilMa, "neil-ma-983b4a275"),
    member("Ryan", "Wang", "Mechanical Co-Lead", ryanWang, "ryan-muxi-wang"),
    member("Ian", "Kwong", "Mechanical Co-Lead", ianKwong, "ikwong"),
    member("Navkaran", "Handa", "Electrical Lead", navkaranHanda, "navkaran-handa"),
    member("Sardor", "Mirkomilov", "Firmware Lead", sardorMirkomilov, "sardormirkomilov"),
    member("Ramy", "Wahib", "ML Co-Lead", ramyWahib, "ramywahib"),
    member("Joanna", "Chen", "Product Lead", joannaChen, "joannach3n"),
];

const F26_SUBTEAMS: TeamTerm["subteams"] =
    [
        {
            name: "Mechanical",
            members: [
                member("Kadir", "Alpay", "Mechanical", kadirAlpay, "kadir-alpay"),
                member("Will", "Choi", "Mechanical", willChoi, "willchoi25"),
                member("Nitish", "Reddy", "Mechanical", nitishReddy, "nitish-t-reddy-60bb18242"),
                member("Samin", "Hussain", "Mechanical", saminHussain, "samin-hussain"),
                member("George", "Girgis", "Mechanical", georgeGirgis, "gmgirgis"),
                member("Andrew", "Saweras", "Mechanical", andrewSaweras, "andrew-saweras"),
                member("Max", "Li", "Mechanical", maxLi, "maxizli"),
                member("Jacob", "Kim", "Mechanical", jacobKim, "jacob-kim08"),
                member("Henry", "Lee", "Mechanical", henryLee, "henry-lee-a4271a279"),
                member("Yusef", "Aziz", "Mechanical", yusefAziz, "yusef-aziz"),
                member("Harry", "Liu", "Mechatronics Co-op", harryLiu, "harry-yuchen-liu"),
            ],
        },
        {
            name: "Electrical",
            members: [
                member("Aidan", "Semple", "Electrical", aidanSemple, "aidan-semple-910691384"),
                member("Alexandre", "Bombardier", "Electrical", alexandreBombardier, "alexandre-bombardier"),
                member("Carter", "Sim", "Electrical", carterSim, "simcarter601"),
                member("Daniel", "Shao", "Electrical", danielShao, "daniel-shao-a12660371"),
                member("Ian", "Van den Steen", "Electrical", ianVanDenSteen, "ianvds"),
                member("Isabella", "Phan", "Electrical", isabellaPhan, "isabellaphan291206"),
                member("Matthew", "Lee", "Electrical", matthewLee, "jamesmatthewlee"),
                member("Rayan", "Shakeel", "Electrical", rayanShakeel, "rayan-shak"),
                member("Luotong", "Shi", "Electrical", luotongShi, "luotongshi"),
            ],
        },
        {
            name: "Firmware",
            members: [
                member("Renee", "Xu", "Firmware", reneeXu, "reneeyyxu"),
                member("Julie", "Yang", "Firmware", julieYang, "julie-y"),
                member("Shivam", "Khatri", "Firmware", shivamKhatri, "khatri-shivam"),
                member("Victor", "Yu", "Firmware", victorYu, "victoryu038"),
                member("Lucas", "Lee", "Firmware + Controls Co-op", lucasLee, "lnhlee"),
            ],
        },
        {
            name: "Machine Learning & Simulation",
            members: [
                member("Rijul", "Chaddha", "ML Senior Engineer", rijulChaddha, "rijulchaddha"),
                member("Farhaan", "Khan", "ML Senior Engineer", farhaanKhan, "farhaan-k"),
                member("Lawrence", "Zou", "ML + Sim", lawrenceZou, "lawrence-zou8"),
                member("Daniel", "Zhang", "Locomotion RL", danielZhang, "yuxu-z"),
                member("Nickolas", "Barandich", "Locomotion RL", nickolasBarandich, "nickolas-barandich"),
                member("Abbas", "Syed", "Perception + ML", abbasSyed, "zabbassyed"),
                member("Emily", "Jing", "ML", emilyJing, "emily-jing"),
                member("Max", "Yuan", "ML", maxYuan, "max-yuan-a0b34b36b"),
                member("Aydan", "Ling", "ML", aydanLing, "aydan-ling"),
                member("Mark", "Ma", "ML", pioneerAvatar, "markma04"),
            ],
        },
        {
            name: "Perception",
            members: [
                member("Sean", "Yang", "Perception + ML", seanYang, "syang07"),
                member("Matthew Long", "Yang", "Perception", matthewLongYang, "matthew-long-yang"),
                member("Alex", "Lewandowski", "Perception", alexLewandowski, "alex-lewandowski"),
                member("Andre", "Hoe", "Perception", andreHoe, "andre-hoe-264125396"),
                member("Nico", "Rotella", "Perception", nicoRotella, "nico-rotella"),
                member("Leah", "Chen", "Perception", leahChen, "leah-chen-157033394"),
                member("Julia", "Chen", "Perception", juliaChen, "linkjuliachen"),
                member("Sonia", "Olar", "Perception", soniaOlar, "sonia-olar"),
                member("Johnson", "Yep", "Perception", johnsonYep, "johnson-yep-680101277"),
                member("Bhavya", "Kurseja", "Perception", bhavyaKurseja, "bhavyakurseja"),
            ],
        },
    ];

// Newest term first: the first entry is what the page shows by default. To add
// a term, define its leads and subteams above and list it here.
export const PIONEER_TERMS: TeamTerm[] = [
    { label: "Fall 2026", leads: F26_LEADS, subteams: F26_SUBTEAMS },
];

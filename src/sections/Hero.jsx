import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import images from "../lib/images";
import WhatsAppButton from "../components/WhatsAppButton";
export default function Hero(){return <section id="home" className="hero">
 <div className="hero-image" style={{backgroundImage:`url("${images.hero}")`}}/>
 <div className="hero-shade"/>
 <div className="hero-content">
  <motion.p initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} className="eyebrow light">INTERIOR DESIGN · TIRUCHIRAPPALLI</motion.p>
  <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:.12}}>Spaces That Speak.<br/><i>Designs That Inspire.</i></motion.h1>
  <motion.p className="hero-copy" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.28}}>Thoughtfully designed interiors that bring together aesthetics, functionality and the art of comfortable living.</motion.p>
  <motion.div className="hero-buttons" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.4}}><a className="button button-light" href="#projects">Explore Our Work <ArrowUpRight size={15}/></a><WhatsAppButton/></motion.div>
 </div>
 <div className="hero-bottom"><span>01 / JJ INTERIOR DECOR</span><a href="#about">SCROLL TO EXPLORE <ArrowDownRight size={14}/></a></div>
</section>}

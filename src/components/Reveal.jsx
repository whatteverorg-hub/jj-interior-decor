import { motion } from "framer-motion";
export default function Reveal({children,className="",delay=0}) {
 return <motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.7,ease:[.22,1,.36,1],delay}}>{children}</motion.div>;
}

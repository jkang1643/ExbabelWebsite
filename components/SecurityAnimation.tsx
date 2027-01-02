import { LockKeyhole, Mic, AudioLines, CircleOff } from "lucide-react";
import s from "./FeatureShowcase.module.css";

export default function SecurityAnimation() {
  return <div className={s.privacy}>
    <strong><LockKeyhole/> Encrypted in transit</strong>
    <div className={s.stream}>
      <Mic/>
      {Array.from({length:35},(_,i) => <i key={i} style={{
        height: i < 15 ? (16 + (i*37)%70)+"%" : "10%",
        animationDelay: (-2 + i*.056).toFixed(3)+"s",
      }}/>)}
      <AudioLines/>
    </div>
    <div className={s.recording}><CircleOff/> Audio recording <b>Off</b></div>
  </div>;
}

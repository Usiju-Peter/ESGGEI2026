/** The original transparent EarthSprings seal with animated contour lines. */
export default function Emblem() {
  return <div aria-hidden="true" className="emblem">
    <svg viewBox="-320 -320 640 640" fill="none">
      {Array.from({length: 19}, (_, i) =>
        <path key={i} d="M-2-222C90-230 221-146 218-15S144 207 30 222-216 151-218 22-112-211-2-222Z"
          stroke={i%4===0 ? "#a36d2b" : "#426b39"} strokeWidth=".85"
          opacity={.46-i*.016} transform={`rotate(${i*5}) scale(${.76+i*.04})`}/>)}
    </svg>
    <img src="/images/logo.png" width="452" height="275" alt="" fetchPriority="high" />
  </div>;
}

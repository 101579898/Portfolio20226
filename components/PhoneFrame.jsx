// A phone, drawn in CSS, with a screenshot on its screen. Used for anything that is a
// web app: in the Gallery, on cards and at the top of case studies.
//   src   – a phone-sized screenshot (about 390 x 844), e.g. "/work/cafe-finder-phone.webp"
//   size  – how wide the phone is (any CSS length), e.g. "260px"
//   children – drawn over the screen (e.g. the Gallery's pixel effect)
import { asset } from "@/lib/asset";

export default function PhoneFrame({ src, alt = "", size, className = "", lazy = true, children }) {
  return (
    <div className={`phone ${className}`} style={size ? { "--pw": size } : undefined}>
      <div className="phone-screen">
        <img src={asset(src)} alt={alt} loading={lazy ? "lazy" : undefined} draggable="false" />
        {children}
      </div>
      <span className="phone-island" aria-hidden="true" />
    </div>
  );
}

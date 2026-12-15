import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export const ProductImages = ({ images, alt = "Termék képe", className = "" }) => {
  const [open, setOpen] = useState(false);
  const hasImages = images?.length > 0
  const slides = hasImages ? images.map((image) => ({ src: image.url })) : [];
  return (
    <>
      <img src={images?.[0]?.url || '/noImage.jpg'} alt={alt}
        className={`${className} ${hasImages ? 'cursor-pointer' : ''}`}
        onClick={() => hasImages && setOpen(true)} />
      {hasImages && <Lightbox open={open} close={() => setOpen(false)} slides={slides} />}
    </>
  );
};

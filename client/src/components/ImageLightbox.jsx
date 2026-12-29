import "./ImageLightbox.css";

const ImageLightbox = ({ image, close }) => {

  if (!image) return null;

  return (
    <div className="lightbox" onClick={close}>
      <img src={image} alt="preview" />
    </div>
  );
};

export default ImageLightbox;
function ProductImage({ src, alt }) {

    const imageStyle = {
        width: "300px",
        height: "300px",
        objectFit: "cover",
        padding: "10px",
    };

  return (
    <>
          <img src={src} alt={alt} style={imageStyle}s/>
    </>
  )
}

export default ProductImage

type ProductCardProps = {
  name: string;
  price: number;
  image: string;
};

function ProductCard({ name, price, image }: ProductCardProps) {
  return (
    <div>
      <img
        src={image}
        alt="Gambar Produk"
        style={{ height: "200px", width: "200px" }}
      />
      <div className="card-body" style={{ padding: "10px" }}>
        <h2>{name}</h2>
        <p>{price}</p>
      </div>
    </div>
  );
}

export default ProductCard;

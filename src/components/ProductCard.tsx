import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Producto } from "../data/productos";

export const ProductCard = ({ id, name, image, price, ingredients, category, stock }: Producto) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="card shadow-sm">
      <img src={image} className="card-img-top" alt={name} />

      <div className="card-body text-center">
        <h5 className="card-title fw-bold">{name}</h5>

        <p className="text-success fw-semibold">${price.toLocaleString("es-CL")}</p>

        <div className="mb-3">
          <small className="text-muted">
            <strong>Ingredientes:</strong>
          </small>
          <div className="mt-1">
            {ingredients.map((ing, i) => (
              <span key={i} className="badge bg-light text-dark me-1 mb-1">
                {ing}
              </span>
            ))}
          </div>
        </div>

        <button
          className="btn btn-warning btn-sm"
          onClick={() => addToCart({ id, name, image, price, ingredients, category, stock })}
        >
          Agregar 🛒
        </button>
      </div>
    </div>
  );
};

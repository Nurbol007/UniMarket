
import { Link } from "react-router-dom";
import {
    Package,
    Laptop,
    BookOpen,
    Calculator,
    Shirt,
    Backpack,
    Lamp,
    User
} from "lucide-react";

const categoryIcons = {
    Electronics: Laptop,
    Books: BookOpen,
    Education: Calculator,
    Clothing: Shirt,
    Accessories: Backpack,
    Dormitory: Lamp
};

export default function ProductCard({ product }) {
    const Icon = categoryIcons[product.category] || Package;

    return (
        <Link
            to={`/products/${product.id}`}
            className="product-card"
        >
            <div className="product-image">
                {product.image_url ? (
                    <img
                        src={product.image_url}
                        alt={product.title}
                    />
                ) : (
                    <Icon size={70} strokeWidth={1.2} />
                )}

                <span className="condition">
                    {product.condition === "new" ? "New" : "Used"}
                </span>
            </div>

            <div className="product-info">
                <span className="product-category">
                    {product.category}
                </span>

                <h3>{product.title}</h3>

                <p>{product.description}</p>

                <strong className="price">
                    {Number(product.price).toLocaleString("ru-RU")} ₸
                </strong>

                <div className="seller">
                    <User size={15} />
                    {product.seller_name}
                </div>
            </div>
        </Link>
    );
}

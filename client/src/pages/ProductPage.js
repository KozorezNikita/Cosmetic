import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config/config";

function ProductPage({ id, goBack }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/product/${id}`);
        //const res = await axios.get(`http://localhost:5000/api/product/${id}`);
        setProduct(res.data);
      } catch (err) {
        setError("Не вдалося завантажити продукт");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p>Завантаження...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return <p>Продукт не знайдено</p>;

  return (
    <div className="product-card">
      <button onClick={goBack}>← Назад</button>

      <div className="product-header">
        <img src={product.picture} alt={product.name} className="product-image" />
        <h1 className="product-name">{product.name}</h1>
        <p className="product-price">{product.price} ₴</p>
      </div>

      <div className="product-section">
        <h3>Сильні сторони</h3>
        <ul>{product.strength.map((s, idx) => <li key={idx}>{s}</li>)}</ul>
      </div>

      <div className="product-section">
        <h3>Слабкі сторони</h3>
        <ul>{product.weakness.map((w, idx) => <li key={idx}>{w}</li>)}</ul>
      </div>

      <div className="product-section">
        <h3>Термін використання</h3>
        <p>{product.term_of_use}</p>
      </div>

      <div className="product-section">
        <h3>Відгуки</h3>
        <p><strong>Позитивний:</strong> {product.positive_review}</p>
        <p><strong>Негативний:</strong> {product.negative_review}</p>
      </div>

      <div className="product-section">
        <h3>Альтернативи</h3>
        <p><strong>Дешевша:</strong> {product.cheap_alternative}</p>
        <p><strong>Дорожча:</strong> {product.expensive_alternative}</p>
      </div>

      <div className="product-section">
        <h3>Власний досвід</h3>
        <p>{product.own_experience}</p>
      </div>

      <div className="product-tags">
        {product.is_core && <span className="tag core">Core</span>}
        {product.is_quiet_hero && <span className="tag hero">Quiet Hero</span>}
      </div>
    </div>
  );
}

export default ProductPage;
/*import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/product/${id}`);
        setProduct(res.data);
      } catch (err) {
        setError("Не вдалося завантажити продукт");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p>Завантаження...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return <p>Продукт не знайдено</p>;

  return (
    <div className="product-card">
  <div className="product-header">
    <img src={product.picture} alt={product.name} className="product-image" />
    <h1 className="product-name">{product.name}</h1>
    <p className="product-price">{product.price} ₴</p>
  </div>

  <div className="product-section">
    <h3>Сильні сторони</h3>
    <ul>
      {product.strength.map((s, idx) => (
        <li key={idx}>{s}</li>
      ))}
    </ul>
  </div>

  <div className="product-section">
    <h3>Слабкі сторони</h3>
    <ul>
      {product.weakness.map((w, idx) => (
        <li key={idx}>{w}</li>
      ))}
    </ul>
  </div>

  <div className="product-section">
    <h3>Термін використання</h3>
    <p>{product.term_of_use}</p>
  </div>

  <div className="product-section">
    <h3>Відгуки</h3>
    <p><strong>Позитивний:</strong> {product.positive_review}</p>
    <p><strong>Негативний:</strong> {product.negative_review}</p>
  </div>

  <div className="product-section">
    <h3>Альтернативи</h3>
    <p><strong>Дешевша:</strong> {product.cheap_alternative}</p>
    <p><strong>Дорожча:</strong> {product.expensive_alternative}</p>
  </div>

  <div className="product-section">
    <h3>Власний досвід</h3>
    <p>{product.own_experience}</p>
  </div>

  <div className="product-tags">
    {product.is_core && <span className="tag core">Core</span>}
    {product.is_quiet_hero && <span className="tag hero">Quiet Hero</span>}
  </div>
</div>
  );
}

export default ProductPage;
*/
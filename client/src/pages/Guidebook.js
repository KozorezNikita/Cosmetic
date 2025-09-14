import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config/config";

function Guidebook({ onSelectProduct }) {
  const [countries, setCountries] = useState([]);
  const [segments, setSegments] = useState([]);
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedSegment, setSelectedSegment] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  

  // Завантаження країн та сегментів
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/country`); 
        //const res = await axios.get("http://localhost:5000/api/country");
        console.log("answer")
        console.log(res.data)
        setCountries(res.data);
      } catch (err) {
        setError("Не вдалося завантажити країни");
      }
    };
    fetchCountries();

    const fetchSegments = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/segment`);
        //const res = await axios.get("http://localhost:5000/api/segment");
        setSegments(res.data);
      } catch (err) {
        setError("Не вдалося завантажити сегменти");
      }
    };
    fetchSegments();
  }, []);

  // Завантаження брендів після вибору країни + сегменту
  useEffect(() => {
    if (!selectedCountry || !selectedSegment) return;

    const fetchBrands = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
         `${API_BASE_URL}/api/brands/filter?countryId=${selectedCountry}&segmentId=${selectedSegment}`
         //`http://localhost:5000/api/brands/filter?countryId=${selectedCountry}&segmentId=${selectedSegment}`
        );
        setBrands(res.data);
      } catch (err) {
        setError("Не вдалося завантажити бренди");
      } finally {
        setLoading(false);
      }
    };
    fetchBrands();
  }, [selectedCountry, selectedSegment]);

  // Завантаження продуктів після вибору бренду
  useEffect(() => {
    if (!selectedBrand) return;

    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `${API_BASE_URL}/api/products/filter?countryId=${selectedCountry}&segmentId=${selectedSegment}&brandId=${selectedBrand}`
          //`http://localhost:5000/api/products/filter?countryId=${selectedCountry}&segmentId=${selectedSegment}&brandId=${selectedBrand}`
        );
        setProducts(res.data);
      } catch (err) {
        setError("Не вдалося завантажити продукти");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [selectedBrand]);

  return (
    <div className="guidebook-container">
      <h2>Країни</h2>
      <ul>
        {countries.map((c) => (
          <li
            key={c.id}
            onClick={() => {
              setSelectedCountry(c.id);
              setSelectedBrand(null);
              setProducts([]);
            }}
            className={selectedCountry === c.id ? "selected" : ""}
          >
            {c.name}
          </li>
        ))}
      </ul>

      <h2>Сегменти</h2>
      <ul>
        {segments.map((s) => (
          <li
            key={s.id}
            onClick={() => {
              setSelectedSegment(s.id);
              setSelectedBrand(null);
              setProducts([]);
            }}
            className={selectedSegment === s.id ? "selected" : ""}
          >
            {s.name}
          </li>
        ))}
      </ul>

      <h2>Бренди</h2>
      {loading ? (
        <p className="loading">Завантаження брендів...</p>
      ) : (
        <ul>
          {brands.map((b) => (
            <li
              key={b.id}
              onClick={() => setSelectedBrand(b.id)}
              className={selectedBrand === b.id ? "selected" : ""}
            >
              {b.name}
            </li>
          ))}
        </ul>
      )}

      <h2>Продукти</h2>
      {loading ? (
        <p className="loading">Завантаження продуктів...</p>
      ) : (
        <ul>
          {products.map((p) => (
            <li
              key={p.id}
              onClick={() => onSelectProduct(p.id)}
              className="product"
            >
              {p.name}
            </li>
          ))}
        </ul>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default Guidebook;

/*import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Guidebook() {
  const [countries, setCountries] = useState([]);
  const [segments, setSegments] = useState([]);
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedSegment, setSelectedSegment] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // --- Завантаження країн та сегментів ---
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/country");
        setCountries(res.data);
      } catch (err) {
        setError("Не вдалося завантажити країни");
      }
    };
    fetchCountries();

    const fetchSegments = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/segment");
        setSegments(res.data);
      } catch (err) {
        setError("Не вдалося завантажити сегменти");
      }
    };
    fetchSegments();
  }, []);

  // --- Завантаження брендів після вибору країни + сегменту ---
  useEffect(() => {
    if (!selectedCountry || !selectedSegment) return;

    const fetchBrands = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `http://localhost:5000/api/brands/filter?countryId=${selectedCountry}&segmentId=${selectedSegment}`
        );
        setBrands(res.data);
      } catch (err) {
        setError("Не вдалося завантажити бренди");
      } finally {
        setLoading(false);
      }
    };
    fetchBrands();
  }, [selectedCountry, selectedSegment]);

  // --- Завантаження продуктів після вибору бренду ---
  useEffect(() => {
    if (!selectedBrand) return;

    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `http://localhost:5000/api/products/filter?countryId=${selectedCountry}&segmentId=${selectedSegment}&brandId=${selectedBrand}`
        );
        setProducts(res.data);
      } catch (err) {
        setError("Не вдалося завантажити продукти");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [selectedBrand]);

  return (
    <div className="guidebook-container">
  <h2>Країни</h2>
  <ul>
    {countries.map((c) => (
      <li
        key={c.id}
        onClick={() => {
          setSelectedCountry(c.id);
          setSelectedBrand(null);
          setProducts([]);
        }}
        className={selectedCountry === c.id ? "selected" : ""}
      >
        {c.name}
      </li>
    ))}
  </ul>

  <h2>Сегменти</h2>
  <ul>
    {segments.map((s) => (
      <li
        key={s.id}
        onClick={() => {
          setSelectedSegment(s.id);
          setSelectedBrand(null);
          setProducts([]);
        }}
        className={selectedSegment === s.id ? "selected" : ""}
      >
        {s.name}
      </li>
    ))}
  </ul>

  <h2>Бренди</h2>
  {loading ? (
    <p className="loading">Завантаження брендів...</p>
  ) : (
    <ul>
      {brands.map((b) => (
        <li
          key={b.id}
          onClick={() => setSelectedBrand(b.id)}
          className={selectedBrand === b.id ? "selected" : ""}
        >
          {b.name}
        </li>
      ))}
    </ul>
  )}

  <h2>Продукти</h2>
  {loading ? (
    <p className="loading">Завантаження продуктів...</p>
  ) : (
    <ul>
      {products.map((p) => (
        <li
          key={p.id}
          onClick={() => navigate(`/product/${p.id}`)}
          className="product"
        >
          {p.name}
        </li>
      ))}
    </ul>
  )}

  {error && <p className="error">{error}</p>}
</div>
  );
}

export default Guidebook;
*/
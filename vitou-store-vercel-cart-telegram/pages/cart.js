
import { useCart } from '../store/CartContext';

export default function CartPage() {
  const { cart, clearCart } = useCart();

  const goToTelegram = () => {
    window.location.href = "https://t.me/Vitouhuot";
  };

  return (
    <div>
      <h1>Your Cart</h1>
      {cart.length === 0 ? <p>Cart is empty</p> : (
        <ul>
          {cart.map((item, idx) => (
            <li key={idx}>{item.name} - {item.price}$</li>
          ))}
        </ul>
      )}
      {cart.length > 0 && (
        <button onClick={goToTelegram}>Buy Now via Telegram</button>
      )}
    </div>
  );
}

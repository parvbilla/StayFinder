import { useNavigate } from "react-router-dom";
import { useCompare } from "../context/CompareContext";
import { useWishlist } from "../context/WishlistContext";
import toast from "react-hot-toast";
import "./RoomCard.css";

const RoomCard = ({ room }) => {

  const navigate = useNavigate();
  const { addToCompare, compareList } = useCompare();

  const wishlistData = useWishlist() || {};
  const wishlist = wishlistData.wishlist || [];
  const toggleWishlist = wishlistData.toggleWishlist || (() => {});

  const imageUrl =
    room.images?.length > 0
      ? room.images[0]
      : "https://via.placeholder.com/400x250?text=No+Image";

  const isInCompare = compareList.some(item => item._id === room._id);
  const isLiked = wishlist.some(item => item._id === room._id);

  const discount = room.price > 4000 ? 10 : 0;

  const handleCompare = () => {
    const result = addToCompare(room);
    if (result === "max")    toast.error("Max 4 hotels for comparison");
    else if (result === "exists") toast("Already in compare list");
    else if (result === "added")  toast.success(`${room.name} added to compare`);
  };

  const handleWishlist = () => {
    toggleWishlist(room);
    toast(isLiked ? "Removed from wishlist" : "Saved to wishlist ❤️");
  };

  return (
    <div className="room-card">

      {/* IMAGE */}
      <div className="room-image">

        <img src={imageUrl} alt={room.name} />

        <span className="price">₹{room.price}</span>

        {discount > 0 && (
          <span className="discount">-{discount}%</span>
        )}

        {/* ❤️ WISHLIST */}
        <span
          className={`wishlist ${isLiked ? "active" : ""}`}
          onClick={() => handleWishlist()}
        >
          ♥
        </span>

      </div>

      {/* INFO */}
      <div className="room-info">

        <h3>{room.name}</h3>

        <p className="location">📍 {room.city}</p>

        <div className="rating">
          ⭐ {room.rating || 4.5}
        </div>

        <div className="amenities">
          {room.amenities?.slice(0, 3).map((a, i) => (
            <span key={i}>✔ {a}</span>
          ))}
        </div>

        {/* BUTTONS */}
        <div className="card-buttons">

          <button
            className="book-btn"
            onClick={() => navigate(`/room/${room._id}`)}
          >
            View Details
          </button>

          <button
            className={`compare-btn ${isInCompare ? "added" : ""}`}
            onClick={handleCompare}
          >
            {isInCompare ? "Added ✓" : "Compare"}
          </button>

        </div>

      </div>

    </div>
  );
};

export default RoomCard;
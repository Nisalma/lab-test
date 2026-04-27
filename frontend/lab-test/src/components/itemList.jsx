import { deleteItem } from "../api";

export default function ItemList({ items, onRefresh }) {
  // SAFETY FIX 👇
  const safeItems = Array.isArray(items) ? items : [];

  const handleDelete = async (id) => {
    try {
      await deleteItem(id);
      if (onRefresh) onRefresh();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <div>
      <h2>Item List</h2>

      {safeItems.length === 0 ? (
        <p>No items found</p>
      ) : (
        safeItems.map((item, index) => (
          <div key={item._id || index}>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p>Price: {item.price}</p>

            <button onClick={() => handleDelete(item._id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}